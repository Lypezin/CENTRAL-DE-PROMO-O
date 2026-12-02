create or replace function public.get_public_ranking(
  p_promocao_id uuid,
  p_periodo text default null,
  p_busca text default null,
  p_limite integer default 20,
  p_offset integer default 0
)
returns table (
  posicao bigint,
  periodo text,
  pessoa_entregadora text,
  praca text,
  total_soma_taxas numeric,
  total_corridas_completadas numeric,
  total_corridas_aceitas numeric,
  total_pedidos_concluidos numeric,
  total_pontos numeric,
  total_registros bigint
)
language plpgsql
security definer
set search_path = pg_catalog, public
as $function$
declare
  v_metrica text;
  v_agrupamento text;
  v_tipo_calculo text;
  v_turnos_ativos text[];
  v_consolidar_geral boolean;
begin
  if p_periodo is not null and p_periodo not in ('GERAL', 'CAFE_DA_MANHA', 'ALMOCO', 'TARDE', 'JANTAR', 'MADRUGADA') then
    raise exception 'Período inválido.' using errcode = '22023';
  end if;

  if not exists (
    select 1 from public.promocoes p
    where p.id = p_promocao_id
      and p.status in ('ativa', 'encerrada')
      and p.tipo = 'ranking_turno'
      and p.config_regras->'elite_internal' is distinct from 'true'::jsonb
  ) then
    return;
  end if;

  select
    coalesce(p.config_regras->'mecanica'->>'metrica', 'faturamento_taxas'),
    coalesce(p.config_regras->'mecanica'->>'agrupamento', 'turno'),
    coalesce(p.config_regras->'mecanica'->>'tipo_calculo', 'ranking'),
    case
      when jsonb_typeof(p.config_turnos) = 'array' then (
        select coalesce(array_agg(t), array[]::text[])
        from jsonb_array_elements_text(p.config_turnos) as t
        where t in ('CAFE_DA_MANHA', 'ALMOCO', 'TARDE', 'JANTAR', 'MADRUGADA')
      )
      else array[]::text[]
    end
  into v_metrica, v_agrupamento, v_tipo_calculo, v_turnos_ativos
  from public.promocoes p
  where p.id = p_promocao_id;

  v_consolidar_geral := (v_agrupamento <> 'turno') or (p_periodo = 'GERAL');

  return query
  with agregados as materialized (
    select
      case when v_consolidar_geral then 'GERAL' else e.periodo end as periodo,
      e.id_da_pessoa_entregadora,
      max(e.pessoa_entregadora) as pessoa_entregadora,
      max(e.praca) as praca,
      sum(e.soma_das_taxas_das_corridas_aceitas) as total_soma_taxas,
      sum(e.numero_de_corridas_completadas)::numeric as total_corridas_completadas,
      sum(e.numero_de_corridas_aceitas)::numeric as total_corridas_aceitas,
      sum(e.numero_de_pedidos_aceitos_e_concluidos)::numeric as total_pedidos_concluidos,
      coalesce(sum(e.pontos), 0)::numeric as total_pontos
    from public.entregas e
    where e.promocao_id = p_promocao_id
      and (
        case
          when p_periodo = 'GERAL' then (cardinality(v_turnos_ativos) = 0 or e.periodo = any(v_turnos_ativos))
          when p_periodo is null then true
          else e.periodo = p_periodo
        end
      )
    group by case when v_consolidar_geral then 'GERAL' else e.periodo end,
             e.id_da_pessoa_entregadora
    having case
      when v_metrica = 'faturamento_taxas' then sum(e.soma_das_taxas_das_corridas_aceitas) > 0
      when v_metrica = 'pontos' then coalesce(sum(e.pontos), 0) > 0
      when v_metrica = 'pedidos_aceitos_e_concluidos' then sum(e.numero_de_pedidos_aceitos_e_concluidos) > 0
      else sum(e.numero_de_corridas_completadas) > 0
    end
  ),
  ranqueados as materialized (
    select
      row_number() over (
        order by case
          when v_metrica = 'faturamento_taxas' then a.total_soma_taxas
          when v_metrica = 'pontos' then a.total_pontos
          when v_metrica = 'pedidos_aceitos_e_concluidos' then a.total_pedidos_concluidos
          else a.total_corridas_completadas
        end desc,
        a.total_soma_taxas desc,
        a.pessoa_entregadora asc,
        a.id_da_pessoa_entregadora asc,
        a.periodo asc
      ) as posicao,
      a.*
    from agregados a
  ),
  filtrados as materialized (
    select r.*
    from ranqueados r
    where coalesce(p_busca, '') = ''
       or strpos(lower(coalesce(r.pessoa_entregadora, '')), lower(p_busca)) > 0
  )
  select
    f.posicao,
    f.periodo,
    f.pessoa_entregadora,
    f.praca,
    f.total_soma_taxas,
    f.total_corridas_completadas,
    f.total_corridas_aceitas,
    f.total_pedidos_concluidos,
    f.total_pontos,
    count(*) over ()
  from filtrados f
  order by f.posicao
  limit least(greatest(coalesce(p_limite, 20), 1), 1000)
  offset least(greatest(coalesce(p_offset, 0), 0), 100000);
end;
$function$;

create or replace function public.get_ranking_por_promocao(
  p_promocao_id uuid,
  p_periodo text default null,
  p_praca text default null,
  p_limite integer default 100
)
returns table (
  posicao bigint,
  periodo text,
  id_da_pessoa_entregadora text,
  pessoa_entregadora text,
  praca text,
  total_soma_taxas numeric,
  total_corridas_completadas numeric,
  total_corridas_aceitas numeric,
  total_pedidos_concluidos numeric,
  total_pontos numeric
)
language plpgsql
security definer
set search_path = pg_catalog, public
as $function$
declare
  v_metrica text;
  v_agrupamento text;
  v_tipo_calculo text;
  v_turnos_ativos text[];
  v_consolidar_geral boolean;
begin
  select
    coalesce(p.config_regras->'mecanica'->>'metrica', 'faturamento_taxas'),
    coalesce(p.config_regras->'mecanica'->>'agrupamento', 'turno'),
    coalesce(p.config_regras->'mecanica'->>'tipo_calculo', 'ranking'),
    case
      when jsonb_typeof(p.config_turnos) = 'array' then (
        select coalesce(array_agg(t), array[]::text[])
        from jsonb_array_elements_text(p.config_turnos) as t
        where t in ('CAFE_DA_MANHA', 'ALMOCO', 'TARDE', 'JANTAR', 'MADRUGADA')
      )
      else array[]::text[]
    end
  into v_metrica, v_agrupamento, v_tipo_calculo, v_turnos_ativos
  from public.promocoes p
  where p.id = p_promocao_id;

  if v_metrica is null then v_metrica := 'faturamento_taxas'; end if;
  if v_agrupamento is null then v_agrupamento := 'turno'; end if;
  if v_tipo_calculo is null then v_tipo_calculo := 'ranking'; end if;
  if v_turnos_ativos is null then v_turnos_ativos := array[]::text[]; end if;

  v_consolidar_geral := (v_agrupamento <> 'turno') or (p_periodo = 'GERAL');

  return query
  select
    row_number() over (
      order by
        case
          when v_metrica = 'faturamento_taxas' then sum(e.soma_das_taxas_das_corridas_aceitas)
          when v_metrica = 'pontos' then coalesce(sum(e.pontos), 0)
          when v_metrica = 'pedidos_aceitos_e_concluidos' then sum(e.numero_de_pedidos_aceitos_e_concluidos)
          else sum(e.numero_de_corridas_completadas)
        end desc,
        sum(e.soma_das_taxas_das_corridas_aceitas) desc
    ) as posicao,
    case when v_consolidar_geral then 'GERAL' else e.periodo end as periodo,
    e.id_da_pessoa_entregadora,
    max(e.pessoa_entregadora) as pessoa_entregadora,
    max(e.praca) as praca,
    sum(e.soma_das_taxas_das_corridas_aceitas) as total_soma_taxas,
    sum(e.numero_de_corridas_completadas)::numeric as total_corridas_completadas,
    sum(e.numero_de_corridas_aceitas)::numeric as total_corridas_aceitas,
    sum(e.numero_de_pedidos_aceitos_e_concluidos)::numeric as total_pedidos_concluidos,
    coalesce(sum(e.pontos), 0)::numeric as total_pontos
  from public.entregas e
  where e.promocao_id = p_promocao_id
    and (
      case
        when p_periodo = 'GERAL' then (cardinality(v_turnos_ativos) = 0 or e.periodo = any(v_turnos_ativos))
        when p_periodo is null then true
        else e.periodo = p_periodo
      end
    )
    and (p_praca is null or e.praca = p_praca)
  group by
    case when v_consolidar_geral then 'GERAL' else e.periodo end,
    e.id_da_pessoa_entregadora
  having
    case
      when v_metrica = 'faturamento_taxas' then sum(e.soma_das_taxas_das_corridas_aceitas) > 0
      when v_metrica = 'pontos' then coalesce(sum(e.pontos), 0) > 0
      when v_metrica = 'pedidos_aceitos_e_concluidos' then sum(e.numero_de_pedidos_aceitos_e_concluidos) > 0
      else sum(e.numero_de_corridas_completadas) > 0
    end
  order by
    case
      when v_metrica = 'faturamento_taxas' then sum(e.soma_das_taxas_das_corridas_aceitas)
      when v_metrica = 'pontos' then coalesce(sum(e.pontos), 0)
      when v_metrica = 'pedidos_aceitos_e_concluidos' then sum(e.numero_de_pedidos_aceitos_e_concluidos)
      else sum(e.numero_de_corridas_completadas)
    end desc,
    sum(e.soma_das_taxas_das_corridas_aceitas) desc
  limit p_limite;
end;
$function$;

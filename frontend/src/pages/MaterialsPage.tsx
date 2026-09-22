import { X } from 'lucide-react'
import { Container } from '../components/layout/Container'
import { FilterBar } from '../components/filters/FilterBar'
import { MaterialGrid } from '../components/materials/MaterialGrid'
import { Button } from '../components/ui/Button'
import { useFilters } from '../hooks/useFilters'
import { useMaterials } from '../hooks/useMaterials'
import { formatNumber } from '../lib/format'

/** Страница материалов: поиск, три фильтра и карточки (разделы 6-11 ТЗ) */
export function MaterialsPage() {
  const { filters, activeCount, setQuery, applyGroup, resetAll } = useFilters()
  const { data, loading, error, reload } = useMaterials(filters)
  const materials = data ?? []

  return (
    <Container className="py-10">
      <div className="flex flex-col gap-1">
        <h1 className="text-2xl font-semibold tracking-tight text-ink">Материалы</h1>
        <p className="text-sm text-ink-muted">
          {loading ? 'Загружаем материалы...' : `Найдено: ${formatNumber(materials.length)}`}
        </p>
      </div>

      <div className="mt-6 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <FilterBar
          grades={filters.grades}
          types={filters.types}
          subjects={filters.subjects}
          onApplyGroup={applyGroup}
        />

        {activeCount > 0 ? (
          <button
            type="button"
            onClick={resetAll}
            className="self-start rounded-xl px-3 py-2 text-sm font-medium text-ink-soft transition hover:bg-brand-50 hover:text-brand-700 lg:self-auto"
          >
            Сбросить все фильтры
          </button>
        ) : null}
      </div>

      {filters.query ? (
        <div className="mt-4 flex flex-wrap items-center gap-2">
          <span className="text-sm text-ink-muted">Поиск:</span>
          <span className="inline-flex items-center gap-2 rounded-full border border-brand-100 bg-brand-50 px-3 py-1.5 text-sm text-brand-700">
            {filters.query}
            <button
              type="button"
              onClick={() => {
                setQuery('')
              }}
              aria-label="Очистить поисковый запрос"
              className="flex size-5 items-center justify-center rounded-full transition hover:bg-brand-100"
            >
              <X className="size-3.5" aria-hidden="true" />
            </button>
          </span>
        </div>
      ) : null}

      <div className="mt-6">
        <MaterialGrid
          materials={materials}
          loading={loading}
          error={error}
          onRetry={reload}
          emptyTitle="Ничего не найдено"
          emptyDescription="Попробуйте изменить условия поиска или выбрать другие фильтры."
          emptyAction={
            activeCount > 0 ? (
              <Button variant="outline" onClick={resetAll}>
                Сбросить фильтры
              </Button>
            ) : null
          }
        />
      </div>
    </Container>
  )
}

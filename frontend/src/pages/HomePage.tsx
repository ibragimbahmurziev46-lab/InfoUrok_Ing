import { Search } from 'lucide-react'
import { useState } from 'react'
import type { FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { AiAssistant } from '../components/ai/AiAssistant'
import { Container } from '../components/layout/Container'
import { MaterialGrid } from '../components/materials/MaterialGrid'
import { Button } from '../components/ui/Button'
import { buttonClasses } from '../components/ui/buttonClasses'
import { Input } from '../components/ui/Input'
import { APP_DESCRIPTION, APP_TAGLINE } from '../config/app'
import { usePopularMaterials } from '../hooks/useMaterials'

/** Главная страница: Hero (раздел 5 ТЗ), популярные материалы и блок ИИ (раздел 13 ТЗ) */
export function HomePage() {
  const navigate = useNavigate()
  const [query, setQuery] = useState('')
  const { data, loading, error, reload } = usePopularMaterials(6)
  const materials = data ?? []

  const submitSearch = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const trimmed = query.trim()
    navigate(trimmed ? `/materials?q=${encodeURIComponent(trimmed)}` : '/materials')
  }

  return (
    <>
      <section className="border-b border-line bg-surface py-14 sm:py-20">
        <Container className="flex flex-col items-center gap-5 text-center">
          <span className="rounded-full border border-brand-100 bg-brand-50 px-3 py-1 text-xs font-medium text-brand-700">
            Образовательная платформа
          </span>
          <h1 className="max-w-3xl text-3xl font-semibold tracking-tight text-ink sm:text-5xl">
            {APP_TAGLINE}
          </h1>
          <p className="max-w-2xl text-base text-ink-soft sm:text-lg">{APP_DESCRIPTION}</p>

          <form
            onSubmit={submitSearch}
            className="mt-2 flex w-full max-w-2xl flex-col gap-3 sm:flex-row"
          >
            <div className="flex-1">
              <Input
                icon={Search}
                value={query}
                onChange={(event) => {
                  setQuery(event.target.value)
                }}
                placeholder="Найти материал, тему или предмет..."
                aria-label="Найти материал"
                className="h-12 text-base"
              />
            </div>
            <Button type="submit" size="lg">
              Найти
            </Button>
          </form>
        </Container>
      </section>

      <Container className="py-12">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="text-xl font-semibold tracking-tight text-ink">
              Популярные материалы
            </h2>
            <p className="mt-1 text-sm text-ink-muted">Подборка по количеству просмотров</p>
          </div>
          <Link to="/materials" className={buttonClasses('outline', 'sm')}>
            Все материалы
          </Link>
        </div>

        <div className="mt-6">
          <MaterialGrid
            materials={materials}
            loading={loading}
            error={error}
            onRetry={reload}
            emptyTitle="Материалов пока нет"
            emptyDescription="Как только материалы появятся, они отобразятся здесь."
          />
        </div>
      </Container>

      <Container className="pb-16">
        <AiAssistant />
      </Container>
    </>
  )
}

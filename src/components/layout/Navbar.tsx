import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { ChevronDown, Menu, X } from 'lucide-react'
import { navigationData, servicePagesData } from '../../data'
import { ServicePageIcon } from '../icons/ServicePageIcon'
import { Button } from '../ui/Button'
import { Swoosh } from '../ui/Smile'
import { Container } from './Container'
import { Logo } from './Logo'

function ServicesMenu() {
  return (
    <div className="invisible absolute left-1/2 top-full w-[40rem] -translate-x-1/2 translate-y-2 pt-3 opacity-0 transition-all duration-200 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
      <ul className="grid grid-cols-2 gap-1 rounded-3xl bg-white p-3 shadow-2xl shadow-brand-950/25 ring-1 ring-brand-100">
        {servicePagesData.data.map((s) => (
          <li key={s.slug}>
            <Link
              to={`/services/${s.slug}`}
              onClick={(e) => e.currentTarget.blur()}
              className="flex items-center gap-3 rounded-2xl p-3 text-sm font-semibold text-slate-800 hover:bg-brand-50 hover:text-brand-700 focus-visible:bg-brand-50 focus-visible:outline-2 focus-visible:outline-brand-600"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-600 text-white">
                <ServicePageIcon name={s.icon} />
              </span>
              {s.title}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}

export function Navbar() {
  const [open, setOpen] = useState(false)
  const regularItems = navigationData.items.filter((i) => !i.highlight)
  const cta = navigationData.items.find((i) => i.highlight)

  return (
    <header className="sticky top-0 z-50 w-full bg-white/95 shadow-sm shadow-brand-950/10 backdrop-blur">
      <Container className="flex min-h-20 items-center justify-between gap-6">
        <Logo variant="header" />

        <nav className="hidden xl:block" aria-label="Primary">
          <ul className="flex items-center gap-7">
            {regularItems.map((item) => (
              <li key={item.id} className="group relative">
                <NavLink
                  to={item.href}
                  end={item.href === '/'}
                  className={({ isActive }) =>
                    `relative inline-flex items-center gap-1 whitespace-nowrap py-6 text-[0.9375rem] font-semibold transition-colors ${
                      isActive ? 'text-brand-700' : 'text-slate-700 hover:text-brand-600'
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      {item.label}
                      {item.id === 'services' ? <ChevronDown className="h-4 w-4" aria-hidden /> : null}
                      {isActive ? <Swoosh className="absolute bottom-3 left-0 !h-2.5 !w-full" /> : null}
                    </>
                  )}
                </NavLink>
                {item.id === 'services' ? <ServicesMenu /> : null}
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          {cta ? (
            <div className="hidden sm:block">
              <Button to={cta.href}>{cta.label}</Button>
            </div>
          ) : null}
          <button
            type="button"
            className="inline-flex rounded-full bg-brand-50 p-3 text-brand-800 transition-colors hover:bg-brand-100 xl:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X aria-hidden className="h-6 w-6" /> : <Menu aria-hidden className="h-6 w-6" />}
            <span className="sr-only">{open ? 'Close menu' : 'Open menu'}</span>
          </button>
        </div>
      </Container>

      {open ? (
        <div id="mobile-menu" className="border-t border-brand-100 bg-white xl:hidden">
          <Container>
            <nav className="flex flex-col py-3 pb-6" aria-label="Mobile">
              {regularItems.map((item) => (
                <NavLink
                  key={item.id}
                  to={item.href}
                  className={({ isActive }) =>
                    `border-b border-brand-100 py-3.5 font-display text-xl font-bold ${
                      isActive ? 'text-brand-600' : 'text-slate-900'
                    }`
                  }
                  end={item.href === '/'}
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </NavLink>
              ))}
              {cta ? (
                <Button to={cta.href} size="lg" className="mt-5 sm:hidden" onClick={() => setOpen(false)}>
                  {cta.label}
                </Button>
              ) : null}
            </nav>
          </Container>
        </div>
      ) : null}
    </header>
  )
}

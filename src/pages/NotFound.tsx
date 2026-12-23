import { Link } from 'react-router'
import { ArrowLeft } from 'lucide-react'
import { profile } from '../data/portfolio'
import { usePageMeta } from '../components/ui'

export default function NotFound() {
  usePageMeta(`Page not found | ${profile.name}`, 'This page does not exist.')
  return (
    <section className="wrap flex min-h-svh flex-col items-start justify-center py-32">
      <h1 className="detail-title title-lg">Page not found</h1>
      <p className="detail-lead">This address does not lead anywhere on this site.</p>
      <Link to="/" viewTransition className="btn btn-solid mt-9"><ArrowLeft size={18} aria-hidden="true" /> Go to the home page</Link>
    </section>
  )
}

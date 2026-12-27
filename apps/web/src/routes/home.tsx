import type { Route } from './+types/home';
import { seo } from '@/lib/seo';
import { Presentation } from '@/components/home/presentation';
export function meta({matches, location}: Route.MetaArgs) { return seo({matches,location},{title:'B.F.C. Sécurité Privée — Votre sécurité, notre exigence',description:'À Héricourt, B.F.C. Sécurité Privée accompagne vos besoins en sécurité événementielle, surveillance, contrôle d’accès et sécurité incendie SSIAP.',image:'/images/landing_page_background.png',jsonLd:[{'@context':'https://schema.org','@type':'WebSite',name:'B.F.C. Sécurité Privée'},{'@context':'https://schema.org','@type':'Organization',name:'B.F.C. Sécurité Privée',email:'direction@bfc-securite-privee.fr',address:{'@type':'PostalAddress',addressLocality:'Héricourt',postalCode:'70400',addressCountry:'FR'}}]}); }
export default function HomePage(){return <Presentation/>;}

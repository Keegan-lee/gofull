import { notFound } from 'next/navigation';

/** Any path no route matches: render the language's not-found page inside its layout. */
export default function CatchAll() {
  notFound();
}

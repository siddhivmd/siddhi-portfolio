import { useEffect, useState } from 'react';
import { resume } from '../data/site';

// One shared check for every Download Resume button on the page.
let cached = null;

function checkResume() {
  if (!cached) {
    cached = fetch(resume.file, { method: 'HEAD', cache: 'no-store' })
      .then((res) => {
        // Dev servers and SPA hosts may answer a missing file with index.html,
        // so a 200 alone is not enough: require a PDF content type.
        const type = res.headers.get('content-type') || '';
        return res.ok && type.includes('pdf');
      })
      .catch(() => false);
  }
  return cached;
}

/** true once public/resume/<file>.pdf exists, so buttons never link to a 404. */
export function useResumeAvailable() {
  const [available, setAvailable] = useState(false);

  useEffect(() => {
    let alive = true;
    checkResume().then((ok) => alive && setAvailable(ok));
    return () => {
      alive = false;
    };
  }, []);

  return available;
}

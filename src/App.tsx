import { lazy, Suspense, useEffect } from 'react';

// Setiap mode dimuat terpisah agar halaman utama tetap ringan
const Portfolio = lazy(() => import('./site/Portfolio'));
const DevMode = lazy(() => import('./components/Layout'));
const CV = lazy(() => import('./site/CV'));
const Book = lazy(() => import('./site/Book'));

const routes: Record<string, React.LazyExoticComponent<() => React.JSX.Element>> = {
    '/': Portfolio,
    '/dev': DevMode,
    '/cv': CV,
    '/book': Book,
};

function App() {
    const path = window.location.pathname.replace(/\/+$/, '') || '/';
    const Page = routes[path] ?? Portfolio;
    const mode = path === '/dev' ? 'dev' : path === '/cv' || path === '/book' ? 'print' : 'site';

    useEffect(() => {
        document.body.dataset.mode = mode;
        document.documentElement.dataset.mode = mode;
    }, [mode]);

    return (
        <Suspense fallback={<div className="min-h-screen" />}>
            <Page />
        </Suspense>
    );
}

export default App;

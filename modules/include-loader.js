async function loadIncludes(root = document) {
    const includeTargets = root.querySelectorAll('[data-include]');

    await Promise.all(
        Array.from(includeTargets).map(async (target) => {
            const source = target.getAttribute('data-include');
            // Ask the server each time, so an update shows on the next visit.
            const response = await fetch(source, { cache: 'no-cache' });

            if (!response.ok) {
                throw new Error(`Unable to load include: ${source}`);
            }

            const template = document.createElement('template');
            template.innerHTML = await response.text();
            await loadIncludes(template.content);
            target.replaceWith(template.content);
        })
    );
}

await loadIncludes();

// The sections arrive after the page loads, so a link such as #cv goes there now.
const target = location.hash && document.getElementById(decodeURIComponent(location.hash.slice(1)));
if (target) {
    const goToTarget = () => target.scrollIntoView({ behavior: 'instant' });
    goToTarget();
    // Pictures above it push it down as they load, so go there again once they have.
    if (document.readyState !== 'complete') {
        window.addEventListener('load', goToTarget, { once: true });
    }
}

await import('../site.js?v=20261005a');

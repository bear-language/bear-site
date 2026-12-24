import Highlighter from 'textmate-highlighter';
import onigurumaUrl from 'vscode-oniguruma/release/onig.wasm?url';
import theme from 'tm-themes/themes/material-theme-ocean.json';
import grammar from './grammars/bear.tmLanguage.json';
import showcase from './samples/showcase.br?raw';

const highlighter = new Highlighter({
    getGrammar: (name) => (name === 'source.bear' ? grammar : undefined),
    getTheme: () => theme,
    getOniguruma: () => onigurumaUrl,
});

document.getElementById('showcase').textContent = showcase;

// peplace every <pre class="bear"> with its highlighted version.
for (const pre of document.querySelectorAll('pre.bear')) {
    const highlighted = await highlighter.highlightToDOM({
        code: pre.textContent,
        grammar: 'source.bear',
        theme: 'material-theme-ocean',
    });
    pre.replaceWith(highlighted);
}

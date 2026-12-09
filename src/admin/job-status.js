(() => {
  const editor = document.querySelector('#nc-root');

  function applyJobStatusStyles() {
    if (location.hash.split('?')[0].replace(/\/$/, '') !== '#/collections/job-postings') return;

    const header = [...editor.querySelectorAll('[role="columnheader"]')]
      .find(column => column.textContent.trim().startsWith('Active/Inactive'));
    const grid = header?.closest('[role="grid"]');
    if (!grid) return;

    // Sveltia exposes the table through ARIA roles but does not mark individual fields in list rows.
    const columnIndex = Array.from(header.parentElement.children).indexOf(header);
    for (const row of grid.querySelectorAll('[role="row"]')) {
      const cell = row.children[columnIndex];
      const label = cell?.getAttribute('role') === 'gridcell' && cell.querySelector('bdi');
      if (!label) continue;

      const status = label.textContent.trim().toLowerCase();
      if (status === 'active' || status === 'inactive') {
        label.dataset.koersJobStatus = status;
      } else {
        delete label.dataset.koersJobStatus;
      }
    }
  }

  new MutationObserver(applyJobStatusStyles).observe(editor, {
    childList: true,
    characterData: true,
    subtree: true,
  });
  window.addEventListener('hashchange', applyJobStatusStyles);
  applyJobStatusStyles();
})();

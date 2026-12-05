import { useEffect, useMemo, useRef, useState } from 'react';

const copy = {
  vi: {
    back: 'Về thư viện tài liệu',
    search: 'Tìm theo tên, chủ đề hoặc khóa học',
    count: (size) => `${size} mục`,
    results: (size) => `${size} kết quả`,
    loading: 'Đang tải danh mục…',
    error: 'Chưa tải được danh mục tài liệu.',
    retry: 'Thử lại',
    empty: 'Không tìm thấy tài liệu phù hợp.',
    preview: 'Xem trước',
    open: 'Mở trên Drive',
    source: 'Thư mục gốc trên Drive',
    close: 'Đóng',
    kinds: { document: 'Tài liệu', pdf: 'PDF', video: 'Video', audio: 'Âm thanh', image: 'Hình ảnh', archive: 'Tệp nén', file: 'Tệp' },
  },
  en: {
    back: 'Back to the resource library',
    search: 'Search by title, topic or course',
    count: (size) => `${size} items`,
    results: (size) => `${size} results`,
    loading: 'Loading the directory…',
    error: 'The resource directory could not be loaded.',
    retry: 'Retry',
    empty: 'No matching resources.',
    preview: 'Preview',
    open: 'Open in Drive',
    source: 'Original Drive folder',
    close: 'Close',
    kinds: { document: 'Document', pdf: 'PDF', video: 'Video', audio: 'Audio', image: 'Image', archive: 'Archive', file: 'File' },
  },
};

const collator = new Intl.Collator('vi', { numeric: true, sensitivity: 'base' });
const previewKinds = new Set(['document', 'pdf', 'video', 'audio', 'image']);
const itemOrder = (item) => item.note ? 0 : item.kind === 'folder' ? 1 : 2;

const normalize = (text) => text.normalize('NFD')
  .replace(/\p{Diacritic}/gu, '')
  .toLowerCase()
  .replace(/đ/g, 'd')
  .trim();

function prepareItems(items, parents = []) {
  return [...items]
    .sort((a, b) => itemOrder(a) - itemOrder(b) || collator.compare(a.name, b.name))
    .map((item) => {
      if (item.kind !== 'folder') return { ...item, path: parents.join(' / '), count: 1 };

      const children = prepareItems(item.items, [...parents, item.name]);
      return { ...item, items: children, count: children.reduce((sum, child) => sum + child.count, 0) };
    });
}

function flattenFiles(items) {
  return items.flatMap((item) => item.kind === 'folder' ? flattenFiles(item.items) : [item]);
}

function FileRow({ item, showPath, t, onPreview }) {
  return (
    <li className="resource-file">
      <div className="resource-file-details">
        <a href={item.url} target="_blank" rel="noreferrer">{item.name}</a>
        <small>{t.kinds[item.kind]}{showPath && item.path ? ` · ${item.path}` : ''}</small>
      </div>
      {previewKinds.has(item.kind) && (
        <button type="button" className="resource-preview-button" onClick={() => onPreview(item)}>
          {t.preview}<span className="resource-visually-hidden"> {item.name}</span>
        </button>
      )}
    </li>
  );
}

function ResourceTree({ items, t, onPreview }) {
  return (
    <ul className="resource-tree">
      {items.map((item) => item.kind === 'folder' ? (
        <li className="resource-folder" key={item.id}>
          <details>
            <summary>
              <span>{item.name}</span>
              <small>{t.count(item.count)}</small>
            </summary>
            <ResourceTree items={item.items} t={t} onPreview={onPreview} />
            <a className="resource-folder-source" href={item.url} target="_blank" rel="noreferrer">{t.open}</a>
          </details>
        </li>
      ) : <FileRow key={item.id} item={item} t={t} onPreview={onPreview} />)}
    </ul>
  );
}

function FilePreview({ item, t, onClose }) {
  const dialog = useRef(null);
  const url = new URL(item.url);
  url.pathname = url.pathname.replace(/\/(view|edit)\/?$/, '/preview');

  useEffect(() => {
    if (!dialog.current.open) dialog.current.showModal();
  }, []);

  return (
    <dialog ref={dialog} className="resource-preview" aria-labelledby="file-preview-title" onClose={onClose}>
      <div className="resource-preview-header">
        <h2 id="file-preview-title">{item.name}</h2>
        <div className="resource-preview-actions">
          <a href={item.url} target="_blank" rel="noreferrer">{t.open}</a>
          <form method="dialog"><button type="submit" className="resource-preview-button">{t.close}</button></form>
        </div>
      </div>
      <iframe title={item.name} src={url.href} allowFullScreen />
    </dialog>
  );
}

export function ResourceDirectory({ section, language, onBack }) {
  const [catalog, setCatalog] = useState(null);
  const [loadError, setLoadError] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState(null);
  const t = copy[language];

  useEffect(() => {
    const controller = new AbortController();
    fetch(`/resources-${section.catalog}.json`, { signal: controller.signal })
      .then((response) => {
        if (!response.ok) throw new Error('Catalog unavailable');
        return response.json();
      })
      .then(setCatalog)
      .catch(() => {
        if (!controller.signal.aborted) setLoadError(true);
      });
    return () => controller.abort();
  }, [section.catalog, attempt]);

  const items = useMemo(() => catalog ? prepareItems(catalog.items) : [], [catalog]);
  const files = useMemo(() => flattenFiles(items), [items]);
  const search = normalize(query);
  const matches = search ? files.filter((file) => normalize(`${file.name} ${file.path}`).includes(search)) : [];

  return (
    <section className="content-section courses-section resource-directory" aria-labelledby="resource-directory-title">
      <header className="resource-intro">
        <a className="button button-text" href="/courses/" onClick={onBack}>← {t.back}</a>
        <h1 id="resource-directory-title">{section.label[language]}</h1>
      </header>
      {loadError ? (
        <div role="alert">
          <p>{t.error}</p>
          <button className="resource-preview-button" type="button" onClick={() => {
            setLoadError(false);
            setAttempt((current) => current + 1);
          }}>{t.retry}</button>
        </div>
      ) : !catalog ? <p role="status">{t.loading}</p> : (
        <>
          <div className="resource-toolbar">
            <input type="search" aria-label={t.search} placeholder={t.search} value={query} onChange={(event) => setQuery(event.target.value)} />
            <a href={catalog.source} target="_blank" rel="noreferrer">{t.source}</a>
          </div>
          <p className="resource-result-count" role="status">{search ? t.results(matches.length) : t.count(files.length)}</p>
          {search ? matches.length ? (
            <ul className="resource-tree">
              {matches.map((item, index) => <FileRow key={`${item.id}-${index}`} item={item} showPath t={t} onPreview={setSelected} />)}
            </ul>
          ) : <p>{t.empty}</p> : <ResourceTree items={items} t={t} onPreview={setSelected} />}
        </>
      )}
      {selected && <FilePreview item={selected} t={t} onClose={() => setSelected(null)} />}
    </section>
  );
}

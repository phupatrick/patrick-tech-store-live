import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowLeft, ArrowUpRight, CirclePlay, FileText, FolderOpen, Headphones, Search } from 'lucide-react';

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
    play: 'Phát trên Drive',
    types: { all: 'Tất cả', reading: 'Tài liệu', video: 'Video', audio: 'Âm thanh' },
    filter: 'Lọc theo định dạng',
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
    play: 'Play in Drive',
    types: { all: 'All', reading: 'Documents', video: 'Video', audio: 'Audio' },
    filter: 'Filter by format',
    kinds: { document: 'Document', pdf: 'PDF', video: 'Video', audio: 'Audio', image: 'Image', archive: 'Archive', file: 'File' },
  },
};

const collator = new Intl.Collator('vi', { numeric: true, sensitivity: 'base' });
const previewKinds = new Set(['document', 'pdf', 'audio', 'image']);
const itemOrder = (item) => item.note ? 0 : item.kind === 'folder' ? 1 : 2;
const matchType = (item, type) => type === 'all' || (type === 'reading' ? ['document', 'pdf'].includes(item.kind) : item.kind === type);

const normalize = (text) => text.normalize('NFD')
  .replace(/\p{Diacritic}/gu, '')
  .toLowerCase()
  .replace(/đ/g, 'd')
  .trim();

function prepareItems(items, overrides, parents = []) {
  return [...items]
    .filter((item) => item.kind === 'folder' || !overrides.get(item.id)?.removed)
    .map((item) => {
      if (item.kind === 'folder') return item;
      const content = overrides.get(item.id)?.content;
      return content ? { ...item, name: content.title || item.name, description: content.description } : item;
    })
    .sort((a, b) => itemOrder(a) - itemOrder(b) || collator.compare(a.name, b.name))
    .map((item) => {
      if (item.kind !== 'folder') return { ...item, path: parents.join(' / '), count: 1 };

      const children = prepareItems(item.items, overrides, [...parents, item.name]);
      return { ...item, items: children, count: children.reduce((sum, child) => sum + child.count, 0) };
    });
}

function flattenFiles(items) {
  return items.flatMap((item) => item.kind === 'folder' ? flattenFiles(item.items) : [item]);
}

function FileRow({ item, showPath, t, onPreview }) {
  const Icon = item.kind === 'video' ? CirclePlay : item.kind === 'audio' ? Headphones : FileText;
  return (
    <li className="resource-file" data-note={item.note ? 'true' : undefined}>
      <span className="resource-row-icon"><Icon size={19} aria-hidden="true" /></span>
      <div className="resource-file-details">
        <a href={item.url} target="_blank" rel="noreferrer">{item.name}</a>
        <small>{t.kinds[item.kind]}{showPath && item.path ? ` · ${item.path}` : ''}</small>
        {item.description && <p>{item.description}</p>}
      </div>
      {item.kind === 'video' && (
        <a className="resource-preview-button resource-play" href={item.url} target="_blank" rel="noreferrer">
          {t.play}<span className="resource-visually-hidden"> {item.name}</span>
        </a>
      )}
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
              <span className="resource-row-icon"><FolderOpen size={19} aria-hidden="true" /></span>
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

export function ResourceDirectory({ section, language, contentApi, onBack }) {
  const [catalog, setCatalog] = useState(null);
  const [changes, setChanges] = useState([]);
  const [loadError, setLoadError] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const [query, setQuery] = useState('');
  const [type, setType] = useState('all');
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

  useEffect(() => {
    const controller = new AbortController();
    fetch(contentApi, { signal: AbortSignal.any([controller.signal, AbortSignal.timeout(6000)]) })
      .then((response) => response.ok ? response.json() : null)
      .then((data) => {
        if (Array.isArray(data?.changes)) setChanges(data.changes.filter((change) => change.section === 'documents'));
      })
      .catch(() => {});
    return () => controller.abort();
  }, [contentApi]);

  const items = useMemo(() => catalog ? prepareItems(catalog.items, new Map(changes.map((change) => [change.id, change]))) : [], [catalog, changes]);
  const files = useMemo(() => flattenFiles(items), [items]);
  const search = normalize(query);
  const filtered = Boolean(search) || type !== 'all';
  const matches = filtered
    ? files.filter((file) => matchType(file, type) && normalize(`${file.name} ${file.path}`).includes(search))
    : [];

  return (
    <section className="content-section courses-section learning-page resource-directory" aria-labelledby="resource-directory-title">
      <header className="learning-masthead">
        <a className="learning-back" href="/courses/" onClick={onBack}><ArrowLeft size={16} aria-hidden="true" /> {t.back}</a>
        <h1 id="resource-directory-title">{section.label[language]}</h1>
        <p>{section.description[language]}</p>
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
            <label className="resource-search">
              <Search size={19} aria-hidden="true" />
              <input type="search" aria-label={t.search} placeholder={t.search} value={query} onChange={(event) => setQuery(event.target.value)} />
            </label>
            <a href={catalog.source} target="_blank" rel="noreferrer">{t.source} <ArrowUpRight size={15} aria-hidden="true" /></a>
          </div>
          <div className="resource-list-heading">
            <div className="resource-filter" role="group" aria-label={t.filter}>
              {Object.entries(t.types).filter(([key]) => key === 'all' || files.some((file) => matchType(file, key))).map(([key, label]) => (
                <button key={key} type="button" aria-pressed={type === key} onClick={() => setType(key)}>{label}</button>
              ))}
            </div>
            <p className="resource-result-count" role="status">{filtered ? t.results(matches.length) : t.count(files.length)}</p>
          </div>
          {filtered ? matches.length ? (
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

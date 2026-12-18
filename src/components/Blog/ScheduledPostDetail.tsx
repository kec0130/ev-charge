import Image from 'next/image';
import type { ScheduledPost } from '@/utils/editorial-release';

type Rich = { text: string; href?: string; bold?: boolean }[];
function Inline({ items }: { items: Rich }) {
  return (
    <>
      {items.map((x, i) =>
        x.href ? (
          <a key={i} href={x.href}>
            {x.bold ? <strong>{x.text}</strong> : x.text}
          </a>
        ) : x.bold ? (
          <strong key={i}>{x.text}</strong>
        ) : (
          <span key={i}>{x.text}</span>
        )
      )}
    </>
  );
}

export default function ScheduledPostDetail({ post }: { post: ScheduledPost }) {
  return (
    <div className='mdx-prose'>
      {post.body.map((b, i) => {
        switch (b.kind) {
          case 'heading':
            return (
              <h2 key={i} id={b.id}>
                {b.text}
              </h2>
            );
          case 'paragraph':
            return (
              <p key={i}>
                <Inline items={b.items} />
              </p>
            );
          case 'list':
            return (
              <ul key={i}>
                {b.rows.map((row, j) => (
                  <li key={j}>
                    <Inline items={row} />
                  </li>
                ))}
              </ul>
            );
          case 'table':
            return (
              <table key={i}>
                <thead>
                  <tr>
                    {b.rows[0].map((cell, j) => (
                      <th scope='col' key={j}>
                        {cell}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {b.rows.slice(1).map((row, j) => (
                    <tr key={j}>
                      {row.map((cell, k) => (
                        <td key={k}>{cell}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            );
          case 'image':
            return (
              <figure key={i}>
                <Image
                  src={'/api/editorial-media/' + post.slug + '/' + b.file}
                  alt={b.alt}
                  width={b.width}
                  height={b.height}
                  style={{ width: '100%', height: 'auto' }}
                />
                <figcaption>
                  {b.caption} · <a href={b.creditUrl}>{b.credit}</a> ·{' '}
                  <a href={b.licenseUrl}>라이선스</a>
                </figcaption>
              </figure>
            );
        }
      })}
      <p>
        표지 사진: <a href={post.coverSource}>{post.coverCredit}</a> ·{' '}
        <a href={post.coverLicense}>라이선스</a>
      </p>
    </div>
  );
}

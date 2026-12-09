import Image from 'next/image';
import Link from 'next/link';
import Icon from '../Common/Icon';
import { jsonLdScript, type ModelPageContent } from '@/utils/usedCarModels';

function PriceChart({ page }: { page: ModelPageContent }) {
  const ceiling = Math.max(...page.points.map((point) => point.maxPrice), 1);
  const showSource = new Set(page.points.map((point) => point.sourceName)).size > 1;
  return (
    <div
      className='price-chart'
      role='img'
      aria-label={`${page.heading} 월별 호가 범위. 숫자는 아래 표에 있습니다.`}
    >
      {page.points.map((point) => {
        const width = Math.max(((point.maxPrice - point.minPrice) / ceiling) * 100, 1.5);
        return (
          <div className='price-chart-row' key={`${point.month}-${point.sourceName}`}>
            <span className='price-chart-label'>
              {point.month}
              {showSource ? <small>{point.sourceName}</small> : null}
            </span>
            <span className='price-chart-track'>
              <span
                className='price-chart-range'
                style={{ left: `${(point.minPrice / ceiling) * 100}%`, width: `${width}%` }}
              />
            </span>
          </div>
        );
      })}
    </div>
  );
}

export default function ModelDetail({ page }: { page: ModelPageContent }) {
  return (
    <>
      <script
        type='application/ld+json'
        dangerouslySetInnerHTML={{ __html: jsonLdScript(page.breadcrumb) }}
      />
      <script
        type='application/ld+json'
        dangerouslySetInnerHTML={{ __html: jsonLdScript(page.dataset) }}
      />
      <nav className='breadcrumb' aria-label='현재 위치'>
        <Link href='/'>홈</Link>
        <span>/</span>
        <Link href='/used-cars/model'>중고 전기차 시세</Link>
        <span>/</span>
        <span>{page.heading}</span>
      </nav>
      <h1 className='page-title'>{page.title}</h1>
      <p className='page-description'>{page.description}</p>
      <div className='price-notice'>
        <Icon name='info' size={19} />
        <p>
          {page.recordedOnLabel} 기록 · {page.latestMonthLabel} 조사 자료. 온라인 매물 호가의
          최저·최고이며 실거래가가 아닙니다.
        </p>
      </div>
      {!page.indexable && (
        <p className='car-footnote'>
          조사 월이 {page.monthCount}개월뿐이라 이 페이지는 검색 색인에서 제외되어 있습니다. 기록
          자체는 아래에서 볼 수 있습니다.
        </p>
      )}
      {page.image && (
        <figure className='model-photo'>
          <Image src={page.image} alt='' width={320} height={200} />
        </figure>
      )}
      <h2 className='section-heading'>최근 호가 범위</h2>
      <div className='model-ranges'>
        {page.latestPoints.map((point) => (
          <article className='model-range' key={point.sourceName}>
            <p>{point.sourceName}</p>
            <strong className='car-price'>{point.priceLabel}</strong>
          </article>
        ))}
      </div>
      <p className='car-footnote'>{page.namingNote}</p>
      <p>
        <Link className='text-link' href={`/used-cars/${page.latestMonth}`}>
          {page.latestMonthLabel} 전체 차종 기록
        </Link>
      </p>
      <section className='price-trend'>
        <h2 className='section-heading'>월별 가격 추이</h2>
        <p className='trend-note'>{page.gapNote}</p>
        <PriceChart page={page} />
        <div className='price-table-wrap'>
          <table className='price-table'>
            <caption>{page.heading} 월별 조사 호가</caption>
            <thead>
              <tr>
                <th scope='col'>조사월</th>
                <th scope='col'>조사명</th>
                <th scope='col'>기록일</th>
                <th scope='col'>최저 호가</th>
                <th scope='col'>최고 호가</th>
              </tr>
            </thead>
            <tbody>
              {page.points.map((point) => (
                <tr key={`${point.month}-${point.sourceName}`}>
                  <th scope='row'>
                    <Link href={`/used-cars/${point.month}`}>{point.monthLabel}</Link>
                  </th>
                  <td>{point.sourceName}</td>
                  <td>{point.recordedOnLabel}</td>
                  <td>{point.minPrice.toLocaleString('ko-KR')}만 원</td>
                  <td>{point.maxPrice.toLocaleString('ko-KR')}만 원</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className='car-footnote'>
          금액 단위는 만 원입니다. 각 행은 그달 온라인 매물에서 본 최저·최고 호가이고, 연식과
          주행거리를 통제한 실거래 통계가 아닙니다.
        </p>
      </section>
      <section className='buy-checklist'>
        <h2 className='section-heading'>사기 전에 확인할 것</h2>
        <ol>
          {page.checklist.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ol>
      </section>
      {page.relatedPosts.length > 0 && (
        <section className='related-guides'>
          <h2 className='section-heading'>함께 보면 좋은 글</h2>
          <ul>
            {page.relatedPosts.map((post) => (
              <li key={post.slug}>
                <Link href={`/blog/${post.slug}`}>
                  {post.title}
                  <Icon name='arrow' size={16} />
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
      <p className='model-more'>
        <Link className='text-link' href='/used-cars/model'>
          다른 차종 시세
        </Link>
      </p>
    </>
  );
}

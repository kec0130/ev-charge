import Link from 'next/link';
import Icon from '../Common/Icon';
import { formatMonthLabel, type ModelSummary } from '@/utils/usedCarModels';

export default function ModelIndex({
  models,
  months,
}: {
  models: ModelSummary[];
  months: string[];
}) {
  return (
    <>
      <nav className='breadcrumb' aria-label='현재 위치'>
        <Link href='/'>홈</Link>
        <span>/</span>
        <span>중고 전기차 시세</span>
      </nav>
      <h1 className='page-title'>차종별 중고 전기차 시세</h1>
      <p className='page-description'>
        검색이 많은 차종의 월별 호가 범위입니다. 연식·주행거리·트림을 맞춘 실거래가가 아니라, 조사
        당시 온라인 매물의 최저·최고 가격입니다.
      </p>
      <div className='price-notice'>
        <Icon name='info' size={19} />
        <p>
          2024년 6월부터 2026년 10월까지는 가격을 수집하지 않았습니다. 그 구간이 비어 있는 것은
          가격이 0원이라는 뜻이 아닙니다.
        </p>
      </div>
      <h2 className='section-heading'>차종 {models.length}개</h2>
      <ul className='model-index'>
        {models.map((model) => (
          <li key={model.slug}>
            <Link href={`/used-cars/model/${model.slug}`}>
              <h2>{model.heading}</h2>
              <p>
                최근 {model.latestMonthLabel} · {model.latestPriceLabel} · 조사 {model.monthCount}
                개월 · 기록일 {model.recordedOnLabel}
              </p>
              {!model.indexable && (
                <p>조사 월이 2개월 미만이라 이 페이지는 검색 색인에서 제외되어 있습니다.</p>
              )}
            </Link>
          </li>
        ))}
      </ul>
      <section className='month-archive-section'>
        <h2 className='section-heading'>월별 기록</h2>
        <div className='month-archive'>
          {months.map((month) => (
            <Link key={month} href={`/used-cars/${month}`}>
              {formatMonthLabel(month)}
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}

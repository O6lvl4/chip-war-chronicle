import type { TimelineEvent } from '../../../types';

export const EVENTS_2026_AI_PART_8: TimelineEvent[] = [
  {
    id: 'ai-368', threadId: 'ai', date: '2026-12-30', weight: 2,
    title: 'inclusionAI、Ling-3.3-flashの4ビットMXFP4版重みを公開',
    body: '既発表の総5600億・活性250億パラメータのMoEモデルについて、MXFP4量子化版をMITライセンスで公開した。公開時の重み53シャードは計約309.86GBで、大規模モデルの保存容量を抑える。実行時メモリや速度の独立検証は未実施。',
    source: 'inclusionAI公式Hugging Faceモデルカード・公開重み',
    sourceUrl: 'https://huggingface.co/inclusionAI/Ling-3.3-flash-mxfp4/tree/27e13f48e8b72e38bae46152fe85d56fc3d620c5',
    sourceTier: 'primary',
  },
  {
    id: 'ai-369', threadId: 'ai', date: '2026-12-31', weight: 3,
    title: 'Xcel Energy、ハイパースケーラーとの20年電力供給契約を開示',
    body: 'データセンター向け20年契約を12月に締結したとSEC書類で開示。約4.4GWの新規発電資源（自社3GW・購入契約1.4GW）と約80億ドルの追加投資を想定する。増分費用は顧客負担とし、2027年の規制当局への申請を予定。顧客名は非公表。',
    source: 'Xcel Energy SEC Form 8-K',
    sourceUrl: 'https://www.sec.gov/Archives/edgar/data/72903/000007290326000195/xel-20261230.htm',
    sourceTier: 'primary',
  },
  {
    id: 'ai-370', threadId: 'ai', date: '2026-12-31', weight: 2,
    title: 'Hyperscale Data、ミシガン拠点でNVIDIA B300サーバーの初回設置完了を発表',
    body: '子会社Alliance Cloud Servicesの既存ネオクラウド顧客が、ミシガンのデータセンターでNVIDIA B300サーバーの初回設置を完了したと発表した。同拠点ではH200も利用されている。今回のB300台数、追加電力需要、稼働率は非公表。',
    source: 'Hyperscale Data公式プレスリリース',
    sourceUrl: 'https://www.prnewswire.com/news-releases/hyperscale-datas-alliance-cloud-services-announces-existing-neocloud-customer-has-completed-first-installation-of-nvidia-b300-servers-at-michigan-data-center-302976784.html',
    sourceTier: 'primary',
  },
];

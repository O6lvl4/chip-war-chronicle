import type { TimelineEvent } from '../../../types';

export const EVENTS_2027_AI: TimelineEvent[] = [
  {
    id: 'ai-376', threadId: 'ai', date: '2027-01-01', weight: 2,
    title: 'Arcee AI、超疎MoEのNeo-Flash・Neo-Lite基盤モデルの重みを公開',
    body: 'Neo-Flashは総4260億パラメータ、活性70.4億（反復層を含む重み活性化131.9億）で18兆トークンを学習。Neo-Liteは総2060億・活性40.7億、65兆トークン学習と公表。両モデルの重みをOpenMDW-1.1で公開した。',
    source: 'Arcee AI公式発表・Hugging Face公開重み',
    sourceUrl: 'https://www.arcee.ai/blog/introducing-neo-flash-base-and-neo-lite-base',
    sourceTier: 'primary',
  },
  {
    id: 'ai-377', threadId: 'ai', date: '2027-01-01', weight: 2,
    title: 'ESDS、Sharon AIのシドニー拠点でB300計算サービスの商用稼働を確認',
    body: 'インドのESDS Software Solutionは、子会社とSharon AIが豪州シドニーの設備受入証明に署名し、1月1日に商用サービスを開始したと取引所へ開示。NVIDIA HGX B300は計8208基（商用計算用8064基、予備144基）で、ストレージ等も利用する。',
    source: 'ESDS Software Solutionインド取引所向け適時開示',
    sourceUrl: 'https://nsearchives.nseindia.com/corporate/ESDS_01012027084657_ESDS_Commencement_Commercial_Operations_BSE_NSE.pdf',
    sourceTier: 'primary',
  },
];

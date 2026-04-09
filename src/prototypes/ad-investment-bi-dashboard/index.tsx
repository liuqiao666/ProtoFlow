/**
 * @name 广告投入 BI 看板
 *
 * 参考资料：
 * - /rules/design-guide.md
 * - /rules/development-guide.md
 * - /src/docs/templates/spec-template.md
 * - /src/themes/antd-new/DESIGN.md
 * - /src/themes/antd-new/designToken.json
 */

import './style.css';

import React, { useEffect, useMemo, useRef } from 'react';
import {
  BarChartOutlined,
  DownloadOutlined,
  FallOutlined,
  RiseOutlined,
  ThunderboltOutlined,
} from '@ant-design/icons';
import {
  Button,
  Card,
  Col,
  ConfigProvider,
  Divider,
  Progress,
  Row,
  Select,
  Space,
  Statistic,
  Table,
  Tag,
  Typography,
} from 'antd';
import * as echarts from 'echarts/core';
import { BarChart, LineChart, PieChart } from 'echarts/charts';
import { GridComponent, LegendComponent, TooltipComponent } from 'echarts/components';
import { CanvasRenderer } from 'echarts/renderers';

echarts.use([BarChart, LineChart, PieChart, GridComponent, LegendComponent, TooltipComponent, CanvasRenderer]);

const { Text, Title } = Typography;

type TrendPoint = {
  date: string;
  spend: number;
  conversions: number;
  roas: number;
};

type ChannelItem = {
  name: string;
  spend: number;
  revenueShare: number;
  roas: number;
  color: string;
};

type CampaignRow = {
  key: string;
  campaignName: string;
  channel: string;
  spend: string;
  clicks: string;
  conversions: number;
  cpa: string;
  roas: number;
  status: '放量中' | '观察中' | '待优化' | '风险';
};

type FunnelStep = {
  name: string;
  value: string;
  ratio: number;
  hint: string;
};

type EChartPanelProps = {
  option: any;
  heightClassName?: string;
};

function EChartPanel({ option, heightClassName }: EChartPanelProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const chartRef = useRef<any>(null);

  useEffect(() => {
    const node = containerRef.current;
    if (!node) {
      return;
    }

    const instance = echarts.init(node);
    chartRef.current = instance;

    const resizeObserver = new ResizeObserver(() => {
      instance.resize();
    });
    resizeObserver.observe(node);

    return () => {
      resizeObserver.disconnect();
      instance.dispose();
      chartRef.current = null;
    };
  }, []);

  useEffect(() => {
    if (!chartRef.current) {
      return;
    }
    chartRef.current.setOption(option, true);
  }, [option]);

  return <div ref={containerRef} className={heightClassName || 'ad-bi-chart'} />;
}

const timeRanges = ['近7天', '近14天', '本月'];

const pulseMetrics = [
  { label: '昨日 ROAS', value: '2.84', hint: '较周均值 +0.21' },
  { label: '预算执行率', value: '78%', hint: '节奏正常，可继续放量' },
  { label: '异常计划数', value: '3', hint: '2 个 CPA 偏高，1 个素材衰减' },
  { label: '素材胜率', value: '36%', hint: '优于上周 4 个百分点' },
];

const overviewMetrics = [
  {
    title: '总消耗',
    value: 1286400,
    precision: 0,
    prefix: '¥',
    suffix: '',
    trend: 12.8,
    tag: '预算可控',
    noteA: { label: '日均消耗', value: '¥183.8k' },
    noteB: { label: '执行进度', value: '78%' },
  },
  {
    title: '总展现',
    value: 128400000,
    precision: 0,
    prefix: '',
    suffix: '',
    trend: 8.3,
    tag: '覆盖增长',
    noteA: { label: 'CPM', value: '¥10.02' },
    noteB: { label: '频次', value: '4.8' },
  },
  {
    title: '总点击',
    value: 2940000,
    precision: 0,
    prefix: '',
    suffix: '',
    trend: 6.1,
    tag: '流量稳定',
    noteA: { label: 'CTR', value: '2.29%' },
    noteB: { label: 'CPC', value: '¥0.44' },
  },
  {
    title: '总转化',
    value: 68420,
    precision: 0,
    prefix: '',
    suffix: '',
    trend: 15.7,
    tag: '效率提升',
    noteA: { label: 'CPA', value: '¥18.80' },
    noteB: { label: 'ROAS', value: '2.67' },
  },
];

const trendData: TrendPoint[] = [
  { date: '03-28', spend: 162000, conversions: 8120, roas: 2.34 },
  { date: '03-29', spend: 171000, conversions: 8450, roas: 2.41 },
  { date: '03-30', spend: 176000, conversions: 9010, roas: 2.53 },
  { date: '03-31', spend: 180000, conversions: 9340, roas: 2.61 },
  { date: '04-01', spend: 184000, conversions: 9660, roas: 2.74 },
  { date: '04-02', spend: 193000, conversions: 10220, roas: 2.82 },
  { date: '04-03', spend: 201000, conversions: 10880, roas: 2.91 },
];

const channels: ChannelItem[] = [
  { name: '巨量引擎', spend: 34, revenueShare: 38, roas: 2.94, color: '#1677ff' },
  { name: '腾讯广告', spend: 26, revenueShare: 24, roas: 2.46, color: '#13c2c2' },
  { name: '小红书', spend: 18, revenueShare: 16, roas: 2.21, color: '#faad14' },
  { name: '百度信息流', spend: 12, revenueShare: 10, roas: 1.88, color: '#ff7875' },
  { name: '联盟渠道', spend: 10, revenueShare: 12, roas: 2.68, color: '#7b61ff' },
];

const budgetProgress = [
  { channel: '巨量引擎', ratio: 84, spend: '¥438k', target: '¥520k' },
  { channel: '腾讯广告', ratio: 76, spend: '¥335k', target: '¥440k' },
  { channel: '小红书', ratio: 69, spend: '¥231k', target: '¥335k' },
  { channel: '百度信息流', ratio: 58, spend: '¥154k', target: '¥265k' },
];

const funnelSteps: FunnelStep[] = [
  { name: '展现', value: '1.28 亿', ratio: 100, hint: '素材覆盖稳定，核心人群占比 61%' },
  { name: '点击', value: '294 万', ratio: 22.9, hint: 'CTR 2.29%，搜索词承接较优' },
  { name: '到站', value: '182 万', ratio: 14.2, hint: '落地页打开率 61.9%' },
  { name: '留资', value: '11.4 万', ratio: 8.9, hint: '表单完成率 6.3%' },
  { name: '成交', value: '6.84 万', ratio: 5.3, hint: '销售跟进效率较上周提升' },
];

const campaignData: CampaignRow[] = [
  { key: '1', campaignName: '春季大促-短视频拉新', channel: '巨量引擎', spend: '¥226,400', clicks: '58.4万', conversions: 14820, cpa: '¥15.28', roas: 3.12, status: '放量中' },
  { key: '2', campaignName: '品牌词搜索放量', channel: '腾讯广告', spend: '¥172,300', clicks: '39.1万', conversions: 8930, cpa: '¥19.29', roas: 2.84, status: '观察中' },
  { key: '3', campaignName: '小红书种草收口', channel: '小红书', spend: '¥118,700', clicks: '24.6万', conversions: 5210, cpa: '¥22.78', roas: 2.31, status: '观察中' },
  { key: '4', campaignName: '通用线索拓量', channel: '百度信息流', spend: '¥96,500', clicks: '18.9万', conversions: 3510, cpa: '¥27.49', roas: 1.76, status: '待优化' },
  { key: '5', campaignName: '联盟冲量活动', channel: '联盟渠道', spend: '¥84,200', clicks: '15.3万', conversions: 2720, cpa: '¥30.96', roas: 1.58, status: '风险' },
];

function formatLargeNumber(value: number) {
  if (value >= 100000000) {
    return `${(value / 100000000).toFixed(2)} 亿`;
  }
  if (value >= 10000) {
    return `${(value / 10000).toFixed(2)} 万`;
  }
  return value.toLocaleString('zh-CN');
}

function getStatusTag(status: CampaignRow['status']) {
  switch (status) {
    case '放量中':
      return <Tag color="success">{status}</Tag>;
    case '观察中':
      return <Tag color="processing">{status}</Tag>;
    case '待优化':
      return <Tag color="warning">{status}</Tag>;
    default:
      return <Tag color="error">{status}</Tag>;
  }
}

const Component: React.FC = () => {
  // Intent: 市场投放负责人需要在晨会中快速判断预算节奏、转化效率与风险项，界面应当专业、清晰、可立即用于经营讨论。
  // Palette: 以 Ant Design 蓝为主轴，辅以青色表示效率提升，浅蓝灰背景模拟经营驾驶舱的理性氛围。
  // Depth: 依赖轻阴影、细边框和顶部渐变头图区分层级，避免厚重拟物。
  // Surfaces: 页面浅底 -> 白色内容卡片 -> 深蓝头部卡片，形成明确但克制的层次。
  // Typography: 延续 Ant Design 的中后台排版体系，强调数字与小标题的可扫描性。
  // Spacing: 4px 基准栅格，页面主节奏使用 12/16/24/28。

  const trendOption = useMemo(() => {
    return {
      tooltip: { trigger: 'axis' },
      legend: {
        top: 8,
        itemWidth: 12,
        textStyle: { color: 'rgba(0,0,0,0.65)' },
      },
      grid: { left: 12, right: 18, top: 52, bottom: 12, containLabel: true },
      xAxis: {
        type: 'category',
        data: trendData.map((item) => item.date),
        axisTick: { show: false },
        axisLine: { lineStyle: { color: 'rgba(15,23,42,0.1)' } },
        axisLabel: { color: 'rgba(0,0,0,0.45)' },
      },
      yAxis: [
        {
          type: 'value',
          name: '消耗 / 转化',
          nameTextStyle: { color: 'rgba(0,0,0,0.45)' },
          splitLine: { lineStyle: { color: 'rgba(15,23,42,0.06)' } },
          axisLabel: { color: 'rgba(0,0,0,0.45)' },
        },
        {
          type: 'value',
          name: 'ROAS',
          min: 2,
          max: 3.2,
          splitLine: { show: false },
          axisLabel: { color: 'rgba(0,0,0,0.45)' },
        },
      ],
      series: [
        {
          name: '广告消耗',
          type: 'bar',
          barWidth: 18,
          data: trendData.map((item) => item.spend),
          itemStyle: {
            color: '#d6e4ff',
            borderRadius: [8, 8, 0, 0],
          },
        },
        {
          name: '转化量',
          type: 'line',
          smooth: true,
          symbolSize: 8,
          data: trendData.map((item) => item.conversions),
          itemStyle: { color: '#1677ff' },
          lineStyle: { width: 3, color: '#1677ff' },
        },
        {
          name: 'ROAS',
          type: 'line',
          yAxisIndex: 1,
          smooth: true,
          symbolSize: 8,
          data: trendData.map((item) => item.roas),
          itemStyle: { color: '#13c2c2' },
          lineStyle: { width: 3, color: '#13c2c2' },
          areaStyle: { color: 'rgba(19,194,194,0.08)' },
        },
      ],
    };
  }, []);

  const channelOption = useMemo(() => {
    return {
      tooltip: { trigger: 'item' },
      legend: { show: false },
      series: [
        {
          type: 'pie',
          radius: ['54%', '76%'],
          center: ['50%', '50%'],
          avoidLabelOverlap: false,
          label: { show: false },
          data: channels.map((item) => ({
            value: item.spend,
            name: item.name,
            itemStyle: { color: item.color },
          })),
        },
      ],
      graphic: [
        {
          type: 'text',
          left: 'center',
          top: '42%',
          style: {
            text: '渠道预算',
            fill: 'rgba(0,0,0,0.45)',
            fontSize: 13,
            fontWeight: 500,
          },
        },
        {
          type: 'text',
          left: 'center',
          top: '50%',
          style: {
            text: '100%',
            fill: 'rgba(0,0,0,0.88)',
            fontSize: 28,
            fontWeight: 700,
          },
        },
      ],
    };
  }, []);

  const columns = [
    { title: 'Campaign', dataIndex: 'campaignName', key: 'campaignName', width: 260 },
    { title: '渠道', dataIndex: 'channel', key: 'channel', width: 120 },
    { title: '消耗', dataIndex: 'spend', key: 'spend', width: 120 },
    { title: '点击量', dataIndex: 'clicks', key: 'clicks', width: 120 },
    { title: '转化量', dataIndex: 'conversions', key: 'conversions', width: 120 },
    { title: 'CPA', dataIndex: 'cpa', key: 'cpa', width: 120 },
    {
      title: 'ROAS',
      dataIndex: 'roas',
      key: 'roas',
      width: 120,
      render: (value: number) => <Text strong style={{ color: value >= 2.5 ? '#1677ff' : '#cf1322' }}>{value.toFixed(2)}</Text>,
    },
    {
      title: '状态',
      dataIndex: 'status',
      key: 'status',
      width: 120,
      render: (value: CampaignRow['status']) => getStatusTag(value),
    },
  ];

  return (
    <ConfigProvider
      theme={{
        token: {
          colorPrimary: '#1677ff',
          colorSuccess: '#52c41a',
          colorWarning: '#faad14',
          colorError: '#ff4d4f',
          borderRadius: 14,
          fontSize: 14,
        },
      }}
    >
      <div className="ad-investment-bi-dashboard">
        <div className="ad-bi-shell">
          <div className="ad-bi-topbar">
            <Row gutter={[20, 20]} align="top" justify="space-between">
              <Col xs={24} lg={14}>
                <div className="ad-bi-topbar__meta">
                  <Tag color="gold" style={{ borderRadius: 999, paddingInline: 10, marginBottom: 12 }}>
                    经营驾驶舱
                  </Tag>
                  <h1 className="ad-bi-topbar__title">广告投入 BI 看板</h1>
                  <div className="ad-bi-topbar__desc">
                    聚焦预算节奏、渠道效率与活动风险，适用于市场晨会与投放复盘。数据更新于今日 09:30。
                  </div>
                </div>
              </Col>
              <Col xs={24} lg={10}>
                <Space wrap style={{ justifyContent: 'flex-end', width: '100%' }}>
                  {timeRanges.map((item, index) => (
                    <Button key={item} type={index === 0 ? 'primary' : 'default'}>
                      {item}
                    </Button>
                  ))}
                  <Select
                    defaultValue="全部渠道"
                    options={[
                      { value: '全部渠道', label: '全部渠道' },
                      { value: '巨量引擎', label: '巨量引擎' },
                      { value: '腾讯广告', label: '腾讯广告' },
                      { value: '小红书', label: '小红书' },
                    ]}
                    style={{ width: 144 }}
                  />
                  <Button icon={<DownloadOutlined />}>导出周报</Button>
                </Space>
              </Col>
            </Row>

            <div className="ad-bi-topbar__pulse">
              {pulseMetrics.map((item) => (
                <div key={item.label} className="ad-bi-pulse-card">
                  <div className="ad-bi-pulse-card__label">{item.label}</div>
                  <div className="ad-bi-pulse-card__value">{item.value}</div>
                  <div className="ad-bi-pulse-card__hint">{item.hint}</div>
                </div>
              ))}
            </div>
          </div>

          <div style={{ marginTop: 22 }} className="ad-bi-alert">
            <Space size={10} align="start">
              <ThunderboltOutlined style={{ color: '#d48806', marginTop: 2 }} />
              <div>
                <Text strong>今日风险提醒：</Text>
                <Text type="secondary"> 百度信息流 2 个计划 CPA 连续 3 天高于目标值 18%，联盟渠道 ROAS 低于 1.6，建议优先收缩预算并替换素材。</Text>
              </div>
            </Space>
          </div>

          <Row gutter={[16, 16]} style={{ marginTop: 20 }}>
            {overviewMetrics.map((item) => (
              <Col xs={24} sm={12} xl={6} key={item.title}>
                <Card className="ad-bi-card ad-bi-kpi-card" bordered={false}>
                  <div className="ad-bi-kpi-meta">
                    <Text type="secondary">{item.title}</Text>
                    <Tag color="blue">{item.tag}</Tag>
                  </div>
                  <Statistic
                    value={item.value}
                    prefix={item.prefix}
                    suffix={item.suffix}
                    precision={item.precision}
                    formatter={(value) => formatLargeNumber(Number(value))}
                  />
                  <Space size={6} style={{ marginTop: 10 }}>
                    {item.trend >= 0 ? <RiseOutlined style={{ color: '#1677ff' }} /> : <FallOutlined style={{ color: '#cf1322' }} />}
                    <Text strong style={{ color: item.trend >= 0 ? '#1677ff' : '#cf1322' }}>
                      {item.trend >= 0 ? '+' : ''}
                      {item.trend}%
                    </Text>
                    <Text type="secondary">较上周</Text>
                  </Space>
                  <div className="ad-bi-kpi-subline">
                    <div className="ad-bi-kpi-subitem">
                      <Text type="secondary">{item.noteA.label}</Text>
                      <div style={{ marginTop: 6, fontWeight: 700 }}>{item.noteA.value}</div>
                    </div>
                    <div className="ad-bi-kpi-subitem">
                      <Text type="secondary">{item.noteB.label}</Text>
                      <div style={{ marginTop: 6, fontWeight: 700 }}>{item.noteB.value}</div>
                    </div>
                  </div>
                </Card>
              </Col>
            ))}
          </Row>

          <Row gutter={[16, 16]} style={{ marginTop: 4 }}>
            <Col xs={24} xl={16}>
              <Card className="ad-bi-card" bordered={false}>
                <Space align="start" style={{ justifyContent: 'space-between', width: '100%' }}>
                  <div>
                    <Title level={4} className="ad-bi-section-title">投放趋势</Title>
                    <div className="ad-bi-section-desc">最近 7 天消耗、转化与 ROAS 联动走势</div>
                  </div>
                  <Tag color="processing" icon={<BarChartOutlined />}>趋势稳定上行</Tag>
                </Space>
                <div style={{ marginTop: 20 }}>
                  <EChartPanel option={trendOption} heightClassName="ad-bi-chart ad-bi-chart--large" />
                </div>
              </Card>
            </Col>
            <Col xs={24} xl={8}>
              <Card className="ad-bi-card" bordered={false}>
                <Title level={4} className="ad-bi-section-title">渠道结构</Title>
                <div className="ad-bi-section-desc">渠道预算占比与成交贡献对比</div>
                <div style={{ marginTop: 16 }}>
                  <EChartPanel option={channelOption} heightClassName="ad-bi-chart" />
                </div>
                <div className="ad-bi-channel-legend">
                  {channels.map((item) => (
                    <div key={item.name} className="ad-bi-channel-legend__item">
                      <div className="ad-bi-channel-legend__left">
                        <span className="ad-bi-dot" style={{ background: item.color }} />
                        <div>
                          <div style={{ fontWeight: 600 }}>{item.name}</div>
                          <div className="ad-bi-table-note">预算 {item.spend}% / 成交 {item.revenueShare}%</div>
                        </div>
                      </div>
                      <Text strong>{item.roas.toFixed(2)}</Text>
                    </div>
                  ))}
                </div>
              </Card>
            </Col>
          </Row>

          <Row gutter={[16, 16]} style={{ marginTop: 4 }}>
            <Col xs={24} xl={8}>
              <Card className="ad-bi-card" bordered={false}>
                <Title level={4} className="ad-bi-section-title">预算执行进度</Title>
                <div className="ad-bi-section-desc">按渠道跟踪预算节奏和消耗速度</div>
                <div className="ad-bi-list" style={{ marginTop: 18 }}>
                  {budgetProgress.map((item) => (
                    <div key={item.channel} className="ad-bi-list-item">
                      <Space style={{ justifyContent: 'space-between', width: '100%' }}>
                        <div style={{ fontWeight: 600 }}>{item.channel}</div>
                        <Text type="secondary">
                          {item.spend} / {item.target}
                        </Text>
                      </Space>
                      <Progress percent={item.ratio} showInfo={false} strokeColor="#1677ff" trailColor="rgba(15,23,42,0.06)" style={{ marginTop: 12, marginBottom: 8 }} />
                      <Text type="secondary">执行率 {item.ratio}%</Text>
                    </div>
                  ))}
                </div>
              </Card>
            </Col>
            <Col xs={24} xl={16}>
              <Card className="ad-bi-card" bordered={false}>
                <Title level={4} className="ad-bi-section-title">转化漏斗</Title>
                <div className="ad-bi-section-desc">从展现到成交的链路效率，定位掉量环节</div>
                <div className="ad-bi-funnel">
                  {funnelSteps.map((item) => (
                    <div key={item.name} className="ad-bi-funnel-row">
                      <Space style={{ justifyContent: 'space-between', width: '100%' }} align="baseline">
                        <div>
                          <div style={{ fontWeight: 700 }}>{item.name}</div>
                          <div className="ad-bi-table-note">{item.hint}</div>
                        </div>
                        <div style={{ textAlign: 'right' }}>
                          <div style={{ fontWeight: 700, fontSize: 18 }}>{item.value}</div>
                          <Text type="secondary">整体占比 {item.ratio}%</Text>
                        </div>
                      </Space>
                      <div className="ad-bi-funnel-bar">
                        <span style={{ width: `${item.ratio}%` }} />
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            </Col>
          </Row>

          <Card className="ad-bi-card" bordered={false} style={{ marginTop: 16 }}>
            <Space align="start" style={{ justifyContent: 'space-between', width: '100%' }}>
              <div>
                <Title level={4} className="ad-bi-section-title">Campaign 表现</Title>
                <div className="ad-bi-section-desc">筛选出当前重点活动，辅助决策放量与优化</div>
              </div>
              <Text type="secondary">按消耗排序 · Top 5</Text>
            </Space>
            <Divider style={{ margin: '16px 0' }} />
            <Table
              columns={columns}
              dataSource={campaignData}
              pagination={false}
              scroll={{ x: 920 }}
              rowClassName={() => 'ad-bi-table-row'}
            />
          </Card>
        </div>
      </div>
    </ConfigProvider>
  );
};

export default Component;

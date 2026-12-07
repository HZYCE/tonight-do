import React from 'react';
import {
  Html,
  Head,
  Preview,
  Body,
  Container,
  Section,
  Row,
  Column,
  Heading,
  Text,
  Button,
  Hr,
  Tailwind,
  pixelBasedPreset
} from 'react-email';

export interface WeeklyBriefProps {
  week: string;
  newActivities: number;
  totalActivities: number;
  latestCommit: string;
  newItems: string[];
  siteUrl: string;
}

export default function WeeklyBrief({
  week,
  newActivities,
  totalActivities,
  latestCommit,
  newItems,
  siteUrl
}: WeeklyBriefProps) {
  return (
    <Html lang="zh-CN">
      <Tailwind
        config={{
          presets: [pixelBasedPreset],
          theme: {
            extend: {
              colors: {
                brand: '#6D5EF8',
                ink: '#1F2430'
              }
            }
          }
        }}
      >
        <Head />
        <Body className="bg-[#f3f3f8] font-sans text-ink">
          <Preview>今晚干嘛 · {week} 周报</Preview>
          <Container className="mx-auto p-5">
            <Section className="rounded-xl bg-brand px-6 py-6">
              <Heading as="h1" className="m-0 text-[24px] leading-[32px] text-white">
                今晚干嘛 · 周报
              </Heading>
              <Text className="mb-0 mt-2 text-[14px] leading-[22px] text-white">{week}</Text>
            </Section>

            <Section className="mt-4 rounded-xl bg-white px-6 py-5">
              <Heading as="h2" className="m-0 text-[18px] leading-[26px] text-ink">
                本周数字
              </Heading>
              <Row className="mt-4">
                <Column className="w-1/2">
                  <Text className="m-0 text-[26px] leading-[34px] text-brand">{newActivities}</Text>
                  <Text className="m-0 text-[13px] leading-[20px] text-[#666]">新增活动</Text>
                </Column>
                <Column className="w-1/2">
                  <Text className="m-0 text-[26px] leading-[34px] text-brand">{totalActivities}</Text>
                  <Text className="m-0 text-[13px] leading-[20px] text-[#666]">活动池总数</Text>
                </Column>
              </Row>
              <Hr className="my-4 border-none border-t border-solid border-[#e5e5ee]" />
              <Text className="m-0 text-[13px] leading-[22px] text-[#555]">
                最新提交：{latestCommit}
              </Text>
            </Section>

            <Section className="mt-4 rounded-xl bg-white px-6 py-5">
              <Heading as="h2" className="m-0 text-[18px] leading-[26px] text-ink">
                新增活动
              </Heading>
              {newItems.map((item, i) => (
                <Text key={i} className="mb-2 mt-3 text-[13px] leading-[22px] text-[#444]">
                  {item}
                </Text>
              ))}
              {newItems.length === 0 && (
                <Text className="mb-0 mt-3 text-[13px] leading-[22px] text-[#888]">
                  本周暂无新增标记。
                </Text>
              )}
            </Section>

            <Hr className="my-5 border-none border-t border-solid border-[#e5e5ee]" />
            <Button
              href={siteUrl}
              className="box-border block w-full rounded-lg bg-brand px-5 py-3 text-center text-[15px] leading-[22px] text-white no-underline"
            >
              打开今晚干嘛
            </Button>
            <Text className="mb-0 mt-5 text-[12px] leading-[20px] text-[#999]">
              由 Jarvis 自动生成 · 混合简报：云上发邮件，电脑开着时对话补发
            </Text>
          </Container>
        </Body>
      </Tailwind>
    </Html>
  );
}

WeeklyBrief.PreviewProps = {
  week: '2026-12-07',
  newActivities: 3,
  totalActivities: 69,
  latestCommit: '0a31837 Update llms.txt and add robots/sitemap',
  newItems: ['点映场', '考试复盘', '深夜关东煮'],
  siteUrl: 'https://hzyce.github.io/tonight-do/'
} satisfies WeeklyBriefProps;

import type { ReactNode } from 'react'
import { ConfigProvider, Layout } from 'antd'
import AppSideBar from './AppSideBar'

export default function AppLayout({ children }: { children: ReactNode }) {
  return (
    <AntdProvider>
      <Layout className='h-screen overflow-auto'>
        <AppSideBar />
        <Layout.Content>
          <div className='min-h-full p-2'>{children}</div>
        </Layout.Content>
      </Layout>
    </AntdProvider>
  )
}

function AntdProvider({ children }: { children: ReactNode }) {
  return (
    <ConfigProvider
      theme={{
        cssVar: true,
        hashed: false,
        // components: {
        //   Layout: {
        //     siderBg: 'red',
        //   },
        //   Menu: {
        //     itemBg: 'var(--ant-color-bg-layout)',
        //   },
        // },
      }}
    >
      {children}
    </ConfigProvider>
  )
}

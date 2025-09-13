import { Layout, Menu, type MenuProps } from 'antd'

const menuItems: MenuProps['items'] = [
  {
    key: 'overview',
    label: 'Overview',
  },
]
export default function AppSideBar() {
  const handleMenuClick = (value) => {
    console.log(value)
  }
  return (
    <Layout.Sider
      theme='light'
      breakpoint='lg'
      className='border-e-0! bg-[var(--ant-color-bg-layout)]!'
    >
      {/* Sider Header */}
      <Menu
        items={menuItems}
        theme='light'
        onClick={handleMenuClick}
        className='border-e-0! bg-[var(--ant-color-bg-layout)]!'
      />
      {/* Sider Footer */}
    </Layout.Sider>
  )
}

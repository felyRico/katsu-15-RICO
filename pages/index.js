import React from 'react';
import { Layout, Menu } from 'antd';
import 'antd/dist/reset.css';

const { Header, Sider, Content, Footer } = Layout;

export default function HomePage() {
  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Header style={{ color: '#fff', fontSize: 18 }}>
        My Ant Design App
      </Header>

      <Layout>
        <Sider width={220} style={{ background: '#001529' }}>
          <Menu
            theme="dark"
            mode="inline"
            defaultSelectedKeys={["home"]}
            style={{ height: '100%', borderRight: 0 }}
          >
            <Menu.Item key="home">Home</Menu.Item>
            <Menu.Item key="about">About</Menu.Item>
            <Menu.Item key="contact">Contact</Menu.Item>
          </Menu>
        </Sider>

        <Layout style={{ padding: '24px' }}>
          <Content
            style={{
              margin: 0,
              minHeight: 280,
              background: '#fff',
              padding: 24,
              borderRadius: 4,
            }}
          >
            <h2>WEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEE</h2>
            <p>OOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOO</p>
          </Content>

          <Footer style={{ textAlign: 'center' }}>2025 WEEEEEEEEEEEE</Footer>
        </Layout>
      </Layout>
    </Layout>
  );
}
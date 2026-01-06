import React from "react";
import AllCountries from "./AllCountries";
import { Layout } from "antd";
const { Header, Content } = Layout;
function App() {
  return (
    <Layout>
      <Header style={{ color: "white", fontSize: "20px" }}>
        All Countries Dashboard
      </Header>
      <Content style={{ padding: "20px" }}>
        <AllCountries />
      </Content>
    </Layout>
  );
}
export default App;

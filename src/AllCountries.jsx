import React, { useState } from "react";
import { Table, Button, Modal, Form, Input } from "antd";

const AllCountries = () => {
  const [countries, setCountries] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // ===== 1) All Countries Button Click – Fetch =====
  const fetchCountries = () => {
    fetch("https://tayseertech.com/paysiiorm/api/sendingcountrylist.json")
      .then((response) => response.json())
      .then((data) => {
        console.log("Fetch se API ka data:", data);

        
        setCountries(data.sendingcountrylist);
      })
      .catch((err) => console.log("Fetch Error:", err));
  };

  // ===== 2) Add Country Submit =====
  const onFinish = (values) => {
    console.log("Added country:", values);

    
    setCountries([...countries, values]);

    setIsModalOpen(false);
  };

  // ===== 3) Table Columns =====
  const columns = [
    { title: "ID", dataIndex: "id", key: "id" },
    { title: "Country Name", dataIndex: "name", key: "name" },
    { title: "Code", dataIndex: "code", key: "code" },
  ];

  return (
    <div>
      <Button type="primary" onClick={fetchCountries}>
        All Countries
      </Button>

      <Button type="primary" onClick={() => setIsModalOpen(true)}>
        Add Country
      </Button>

      <Table
        dataSource={countries}
        columns={columns}
        rowKey="id"
        style={{ marginTop: 20 }}
      />

      <Modal
        title="Add Country"
        open={isModalOpen}
        footer={null}
        onCancel={() => setIsModalOpen(false)}
      >
        <Form layout="vertical" onFinish={onFinish}>
          <Form.Item name="id" label="ID" rules={[{ required: true }]}>
            <Input />
          </Form.Item>

          <Form.Item name="name" label="Country Name" rules={[{ required: true }]}>
            <Input />
          </Form.Item>

          <Form.Item name="code" label="Country Code" rules={[{ required: true }]}>
            <Input />
          </Form.Item>

          <Form.Item>
            <Button type="primary" htmlType="submit">
              Submit
            </Button>
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default AllCountries;

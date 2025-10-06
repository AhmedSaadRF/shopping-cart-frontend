import { useEffect, useState } from "react";
import axios from "axios";
import { Input, Button, List, Card, Typography, Space } from "antd";
import { DeleteOutlined } from "@ant-design/icons";
import "./App.css";

const { Title } = Typography;
const API_URL = "http://localhost:5001/cart";

function App() {
  const [cart, setCart] = useState([]);
  const [item, setItem] = useState({ name: "", price: "", quantity: "" });

  useEffect(() => {
    fetchCart();
  }, []);

  const fetchCart = async () => {
    const { data } = await axios.get(API_URL);
    setCart(data);
  };

  const handleAdd = async () => {
    if (!item.name || !item.price || !item.quantity) return;
    await axios.post(API_URL, item);
    setItem({ name: "", price: "", quantity: "" });
    fetchCart();
  };

  const handleDelete = async (id) => {
    await axios.delete(`${API_URL}/${id}`);
    fetchCart();
  };

  return (
    <div className="container">
      <Card className="card">
        <Title level={2} style={{ textAlign: "center" }}>
          Shopping Cart
        </Title>
        <Space direction="vertical" style={{ width: "100%" }}>
          <Input
            placeholder="Item Name"
            value={item.name}
            onChange={(e) => setItem({ ...item, name: e.target.value })}
          />
          <Input
            type="number"
            placeholder="Price"
            value={item.price}
            onChange={(e) => setItem({ ...item, price: e.target.value })}
          />
          <Input
            type="number"
            placeholder="Quantity"
            value={item.quantity}
            onChange={(e) => setItem({ ...item, quantity: e.target.value })}
          />
          <Button type="primary" onClick={handleAdd} block>
            Add Item
          </Button>
        </Space>
      </Card>

      <List
        className="cart-list"
        itemLayout="horizontal"
        dataSource={cart}
        renderItem={(item) => (
          <List.Item
            actions={[
              // eslint-disable-next-line react/jsx-key
              <Button
                type="text"
                danger
                icon={<DeleteOutlined />}
                onClick={() => handleDelete(item._id)}
              />,
            ]}
          >
            <List.Item.Meta
              title={`${item.name} ($${item.price})`}
              description={`Quantity: ${item.quantity}`}
            />
          </List.Item>
        )}
      />
    </div>
  );
}

export default App;

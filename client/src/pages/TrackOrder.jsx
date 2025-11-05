import React, { useEffect, useState } from "react";
import axios from "axios";

export default function TrackOrder() {
  const [orders, setOrders] = useState([]);

  const fetchOrders = async () => {
    try {
      const res = await axios.get("http://localhost:8080/api/order/order-list", {
        withCredentials: true,
      });
      if (res.data.success) {
        setOrders(res.data.data);
      }
    } catch (err) {
      console.error("Error fetching orders:", err);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  return (
    <div className="container mt-5">
      <h2 className="mb-4 text-center">🛒 Track My Orders</h2>

      {orders.length === 0 ? (
        <div className="alert alert-info text-center">
          No recent orders found.
        </div>
      ) : (
        <div className="row">
          {orders.map((order) => (
            <div key={order._id} className="col-md-6 mb-4">
              <div className="card shadow-sm border-0">
                <div className="card-body">
                  <h5 className="card-title">Order ID: {order._id}</h5>
                  <p>
                    <strong>Payment:</strong> {order.paymentMode} (
                    {order.paymentStatus})
                  </p>
                  <p>
                    <strong>Status:</strong>{" "}
                    <span className="badge bg-primary">{order.orderStatus}</span>
                  </p>
                  <p>
                    <strong>Date:</strong>{" "}
                    {new Date(order.createdAt).toLocaleString()}
                  </p>

                  <h6 className="mt-3">Products:</h6>
                  {order.products.map((item, i) => (
                    <div key={i} className="d-flex align-items-center mb-2">
                      <img
                        src={item.productId?.image || "/no-image.png"}
                        alt="Product"
                        width="60"
                        height="60"
                        className="rounded me-3"
                      />
                      <div>
                        <p className="mb-0 fw-bold">{item.productId?.name}</p>
                        <small>
                          Qty: {item.quantity} | ₹{item.price}
                        </small>
                      </div>
                    </div>
                  ))}

                  <hr />
                  <p className="mb-0">
                    <strong>Total:</strong>{" "}
                    ₹
                    {order.products.reduce(
                      (acc, p) => acc + p.price * p.quantity,
                      0
                    )}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

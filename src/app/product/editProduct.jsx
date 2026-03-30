import React, { useState } from "react";
import { Button, Drawer } from "antd";
const EditProduct = ({ datas }) => {
  console.log("data", datas);
  const [open, setOpen] = useState(false);
  const showDrawer = () => {
    setOpen(true);
  };
  const onClose = () => {
    setOpen(false);
  };
  return (
    <>
      <Button type="primary" onClick={showDrawer}>
        Edit
      </Button>
      <Drawer
        title="Basic Drawer"
        closable={{ "aria-label": "Close Button" }}
        onClose={onClose}
        open={open}
      >
        <p>{datas.title}</p>
        <p>{datas.id}</p>
        <p>{datas.userId}</p>
        <p>{datas.body}</p>
      </Drawer>
    </>
  );
};
export default EditProduct;

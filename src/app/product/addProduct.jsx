import React, { useState } from "react";
import { Button, Drawer } from "antd";
const AddProduct = () => {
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
        Add Product
      </Button>
      <Drawer
        title="Add Product"
        closable={{ "aria-label": "Close Button" }}
        onClose={onClose}
        open={open}
      >
        Add Product
      </Drawer>
    </>
  );
};
export default AddProduct;

import Form from "next/form";

export default function Search() {
  return (
    <Form action="/product">
      <input name="newproduct" />
      <button type="submit">Submit</button>
    </Form>
  );
}

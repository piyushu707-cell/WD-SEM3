import {useParams} from "react-router-dom"

const Product = () => {
  const { pid } = useParams();

  let product;

  switch (pid) {
    case "1":
      product = (
        <>
          <p>Hello</p>
          <p>Xyz</p>
        </>
      );
      break;

    case "2":
      product = (
        <>
          <p>Hello</p>
          <p>abc</p>
        </>
      );
      break;

    default:
      product = <p>Not Found</p>;
      break;
  }

  return (
    <div>
      {product}
    </div>
  );
};

export default Product;
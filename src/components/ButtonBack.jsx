import { useNavigate } from "react-router-dom";
import Button from "./Button";

function ButtonBack() {
  const backNav = useNavigate();
  return (
    <>
      <Button onClick={() => backNav(-1)} type="back">
        BACK
      </Button>
    </>
  );
}

export default ButtonBack;

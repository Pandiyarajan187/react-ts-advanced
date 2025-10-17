// import Input from "./components/Input";

import { useRef } from "react";
// import Button from "./components/Button";
// import Container from "./components/Container";

import Input from "./components/Input";
import Form , { type FormHandle } from "./components/Form";
import Button from "./components/Button";

function App() {
  // const input = useRef<HTMLInputElement>(null)
  const customRef = useRef<FormHandle>(null)

  function handleSave(data: unknown) {
    const extractedData = data as { name: string, age: string }
    console.log(extractedData);
    customRef.current?.clear()

  }
  return (
    <main>
      {/* <Input id="name" label="Your Name" type="text" />
      <Input id="age" label="Your Age" type="number" /> */}
      {/* <p>
        <Button>
          A button
        </Button>
      </p>
      <p>
        <Button href="https://google.com">
          link
        </Button>
      </p> */}
      {/* <Container as={Button} onClick={() => {}}>
        Click ME
      </Container> */}
      {/* <Input label="Test" id="test" ref={input} /> */}

      <Form onSave={handleSave} ref={customRef}>
        <Input type="text" label="Name" id="name" />
        <Input type="number" label="Age" id="age" />
        <p>
          <Button>Save</Button>
        </p>
      </Form>

    </main>
  )
}

export default App;

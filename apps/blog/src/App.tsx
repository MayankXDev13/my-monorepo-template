import { formatDate } from "@myapp/utils";

function App() {
  return (
    <>
      <h1>hello from blog</h1>
      <p>{formatDate(new Date())}</p>
    </>
  );
}

export default App;

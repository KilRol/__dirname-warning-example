import {
  MarkdownEditorView,
  useMarkdownEditor,
} from "@gravity-ui/markdown-editor";
import {
  Flex,
  ThemeProvider,
  ToasterComponent,
  ToasterProvider,
} from "@gravity-ui/uikit";
import { toaster } from "@gravity-ui/uikit/toaster-singleton";

import "@gravity-ui/uikit/styles/styles.css";

const App = () => {
  const editor = useMarkdownEditor({});

  return (
    <ThemeProvider>
      <ToasterProvider toaster={toaster}>
        <ToasterComponent />
          <MarkdownEditorView editor={editor} stickyToolbar={false} />
      </ToasterProvider>
    </ThemeProvider>
  );
};

export default App;

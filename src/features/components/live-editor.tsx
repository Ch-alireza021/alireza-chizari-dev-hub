"use client";
import { CodeEditor, SandpackProvider } from "@codesandbox/sandpack-react";
import { useTheme } from "next-themes";
export default function LiveEditor({
  code,
  onChange,
}: {
  code: string;
  onChange: (value: string) => void;
}) {
  const { resolvedTheme } = useTheme();
  return (
    <SandpackProvider
      template="react-ts"
      options={{ autorun: false }}
      theme={resolvedTheme === "light" ? "light" : "dark"}
    >
      <CodeEditor
        initMode="immediate"
        code={code}
        filePath="/Example.tsx"
        showLineNumbers
        wrapContent
        onCodeUpdate={onChange}
      />
    </SandpackProvider>
  );
}

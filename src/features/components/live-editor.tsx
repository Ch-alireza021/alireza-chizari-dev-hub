"use client";
import { CodeEditor, SandpackProvider } from "@codesandbox/sandpack-react";
import { useTheme } from "next-themes";
export default function LiveEditor({
  code,
  onChange,
  filePath = "/Example.tsx",
}: {
  code: string;
  onChange: (value: string) => void;
  filePath?: string;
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
        filePath={filePath}
        showLineNumbers
        wrapContent
        onCodeUpdate={onChange}
      />
    </SandpackProvider>
  );
}

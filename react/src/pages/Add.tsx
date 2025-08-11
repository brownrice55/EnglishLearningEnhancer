import Header from "../components/Header";
import FormSettings from "../components/FormSettings";

export default function Add() {
  return (
    <>
      <Header
        title="新規追加"
        description="新規追加のページです"
        keywords="英語,英語 勉強"
      />
      <FormSettings selectedKey={0} onUpdate={() => {}} isCompleted={false} />
    </>
  );
}

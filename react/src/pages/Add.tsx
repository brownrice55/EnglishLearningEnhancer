import Header from "../components/Header";
import CommonForm from "../components/CommonForm";

export default function Add() {
  return (
    <>
      <Header
        title="新規追加"
        description="新規追加のページです"
        keywords="英語,英語 勉強"
      />
      <p>新規追加</p>
      <CommonForm selectedKey={0} onUpdate={() => {}} isCompleted={false} />
    </>
  );
}

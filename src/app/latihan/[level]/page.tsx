import Header from "@/components/Header";
import Practice from "./Practice";
import { getLesson } from "@/data/lessons";
export default function PracticePage({params}:{params:{level:string}}){
 const level=Number(params.level);
 if(!Number.isInteger(level)||level<1||level>30) return <><Header/><main className="mx-auto max-w-3xl p-10">Level tidak ditemukan.</main></>;
 return <><Header/><Practice lesson={getLesson(level)}/></>;
}

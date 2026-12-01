import type { Lesson } from "@/data/lessons";
export type Answer = { role:string; grammaticalCase:string; sign:string; reason:string };
const norm=(s:string)=>s.trim().toLowerCase().replace(/\s+/g," ");
export function evaluate(lesson:Lesson, answers:Answer[]) {
  const details=lesson.words.map((word,i)=>{
    const a=answers[i] || {role:"",grammaticalCase:"",sign:"",reason:""};
    const roleOK=norm(a.role)===norm(word.role) || (word.acceptedRoles||[]).some(x=>norm(x)===norm(a.role));
    const caseOK=norm(a.grammaticalCase)===norm(word.case);
    const signOK=norm(a.sign)===norm(word.sign);
    const reasonOK=norm(a.reason).length>=12;
    const parts=[roleOK,caseOK,signOK,reasonOK];
    return {index:i,token:word.token,correct:parts.filter(Boolean).length,total:4,parts,answer:a,solution:word};
  });
  const earned=details.reduce((n,d)=>n+d.correct,0);
  const total=details.length*4;
  return {score:Math.round(earned/total*100),earned,total,details,passed:earned/total>=0.7};
}

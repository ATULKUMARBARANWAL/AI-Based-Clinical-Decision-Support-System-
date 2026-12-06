"use client";
import {useEffect,useState} from "react";
import {getMyPatients,getPatients,getObservations} from "../services/clinical.service";
import {listRecords,getRecord,mutateRecord,type RecordData} from "../services/workspace.service";
import type {ClinicalPatient,Observation} from "../types/clinical.types";
import ClinicalWorkspaceSection from "../sections/ClinicalWorkspaceSection";
export default function ClinicalWorkspaceContainer({tab,admin,patientId=""}:{tab:string;admin:boolean;patientId?:string}){
 const [patients,setPatients]=useState<ClinicalPatient[]>([]);const [observations,setObservations]=useState<Observation[]>([]);const [records,setRecords]=useState<RecordData[]>([]);const [detail,setDetail]=useState<RecordData>();const [result,setResult]=useState<RecordData>();const [error,setError]=useState("");const [busy,setBusy]=useState(false);const [loading,setLoading]=useState(true);
 const path=tab==="Monitoring Plans"?"/monitoring-plans":tab==="Alerts"?"/alerts":tab==="Human Review"||tab==="Reports"?"/human-review":"";
 async function refresh(){const [p,o,r]=await Promise.all([admin?getPatients():getMyPatients(),getObservations(),path?listRecords(path):Promise.resolve([])]);setPatients(p);setObservations(o);setRecords(r);}
 useEffect(()=>{setLoading(true);refresh().catch(e=>setError(e.message)).finally(()=>setLoading(false));},[tab,admin]);
 async function action(url:string,method:string,data?:RecordData){setBusy(true);setError("");try{const value=await mutateRecord(url,method,data);if(url.startsWith("/prediction/"))setResult(value);else setDetail(undefined);await refresh();}catch(e){setError(e instanceof Error?e.message:"Request failed");}finally{setBusy(false);}}
 async function open(id:string){setBusy(true);setError("");try{setDetail(await getRecord(path+"/"+id));}catch(e){setError(e instanceof Error?e.message:"Request failed");}finally{setBusy(false);}}
 return <ClinicalWorkspaceSection {...{tab,admin,patientId,patients,observations,records,detail,result,error,busy,loading,action,open}} close={()=>setDetail(undefined)}/>;
}

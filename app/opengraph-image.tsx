import { ImageResponse } from "next/og";

export const alt = "Noah Larsen — I build technology that solves business problems";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(<div style={{ width:"100%", height:"100%", display:"flex", flexDirection:"column", justifyContent:"space-between", background:"#f4f2ec", color:"#111827", padding:"68px 76px", fontFamily:"Arial, sans-serif" }}><div style={{display:"flex",justifyContent:"space-between",fontSize:22,fontWeight:700}}><span style={{display:"flex"}}>Noah Larsen<span style={{color:"#2557d6"}}>.</span></span><span style={{color:"#646872",fontWeight:400}}>Technology · Business · People</span></div><div style={{display:"flex",flexWrap:"wrap",fontSize:78,lineHeight:.98,letterSpacing:"-4px",fontWeight:700,maxWidth:1000}}>I build technology that solves&nbsp;<span style={{color:"#2557d6"}}>business problems.</span></div><div style={{display:"flex",justifyContent:"space-between",borderTop:"1px solid #d6d3cb",paddingTop:26,fontSize:20,color:"#646872"}}><span>Information Systems · BYU</span><span>Software · Automation · Data</span></div></div>, size);
}

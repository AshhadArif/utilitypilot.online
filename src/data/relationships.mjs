export const affiliatedServices=[
 {name:'CompareForge',url:'https://compareforge.online/'},
 {name:'Bazmino Creatives',url:'https://bazminocreatives.com/'},
 {name:'CalculatorMe',url:'https://calculatorme.org/'},
 {name:'DatePilot',url:'https://datepilot.online/'}
];
export const affiliatedServiceNames=`${affiliatedServices.slice(0,-1).map(s=>s.name).join(', ')} and ${affiliatedServices.at(-1).name}`;
export function relationshipDisclosure(name){
 if(!affiliatedServices.some(s=>s.name===name))throw new Error(`Unknown affiliated service: ${name}`);
 return `<p class="relationship-note"><strong>Relationship:</strong> ${name} is affiliated with UtilityPilot’s operator. This is a related resource, not a paid placement; UtilityPilot receives no affiliate commission for the link.</p>`;
}

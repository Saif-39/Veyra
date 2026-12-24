const jobs=[
  {pickup:850,pickupName:'Lago di Sera',dropoff:3350,dropoffName:'Bosco Verde'},
  {pickup:4950,pickupName:'Bosco Verde',dropoff:7550,dropoffName:'San Luca'},
  {pickup:9150,pickupName:'San Luca',dropoff:11950,dropoffName:'Val di Rocca'},
  {pickup:13900,pickupName:'Val di Rocca',dropoff:16900,dropoffName:'Passo delle Aquile'},
  {pickup:19300,pickupName:'Costa d’Oro',dropoff:22600,dropoffName:'Punta Stella'}
]
export function createTaxiShift(){
  return {jobs,index:0,phase:'pickup',fares:0,missed:0,earnings:0}
}
export function taxiTarget(shift){
  if(!shift||shift.index>=shift.jobs.length)return null
  const job=shift.jobs[shift.index],pickup=shift.phase==='pickup'
  return {type:shift.phase,name:pickup?job.pickupName:job.dropoffName,
    distance:pickup?job.pickup:job.dropoff}
}
export function advanceTaxiShift(shift,distance,kmh){
  const target=taxiTarget(shift)
  if(!target)return {complete:true}
  if(distance>target.distance+65){
    shift.missed++
    shift.index++
    shift.phase='pickup'
    return {kind:'missed',complete:shift.index>=shift.jobs.length}
  }
  if(Math.abs(distance-target.distance)<=26&&kmh<=8){
    if(shift.phase==='pickup'){
      shift.phase='dropoff'
      return {kind:'pickup',name:target.name}
    }
    const job=shift.jobs[shift.index]
    const fare=450+Math.round((job.dropoff-job.pickup)*.28)
    shift.fares++
    shift.earnings+=fare
    shift.index++
    shift.phase='pickup'
    return {kind:'dropoff',name:target.name,earnings:fare,complete:shift.index>=shift.jobs.length}
  }
  return null
}

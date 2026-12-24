const jobs=[
  {pickup:850,pickupName:'Lake Auren',dropoff:3350,dropoffName:'Thornwood'},
  {pickup:4950,pickupName:'Thornwood',dropoff:7550,dropoffName:'Bellwater'},
  {pickup:9150,pickupName:'Bellwater',dropoff:11950,dropoffName:'Greyvale'},
  {pickup:13900,pickupName:'Greyvale',dropoff:16900,dropoffName:'Skyreach Pass'},
  {pickup:19300,pickupName:'Solmere Coast',dropoff:22600,dropoffName:'Cape Solace'}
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

/* Ephemeral, compare-and-swap relay session. */
function createRelayGate(owner,reader,equal){
 let revision=0,state=null;
 return {
  read(token){return equal(token,owner)||equal(token,reader)?{status:200,body:{revision,state}}:{status:401,body:{error:"Unauthorized"}}},
  write(token,input){if(!equal(token,owner))return {status:403,body:{error:"Controller access required"}};if(!input||!Number.isSafeInteger(input.revision)||!input.state||typeof input.state!=="object"||Array.isArray(input.state)||!input.state.timer||!input.state.brand||!input.state.design)return {status:400,body:{error:"Invalid state"}};if(input.revision!==revision)return {status:409,body:{revision,state}};state=input.state;revision++;return {status:200,body:{revision,state}}}
 };
}
module.exports={createRelayGate};

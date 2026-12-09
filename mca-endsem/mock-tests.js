const Mocks = [
{
 title:"Set 1 · Logic, Circuits & Foundations", coverage:"Boolean logic through MIPS and introductory pipelining",
 q:[
 ["Boolean logic","For A=1 and B=0, what is A AND B?",["0","1","A","Undefined"],0,"AND is 1 only when both inputs are 1."],
 ["Universal gates","Which gate alone can implement any Boolean function?",["XOR","NAND","BUFFER","AND"],1,"NAND is functionally complete."],
 ["Boolean laws","Simplify X + X·Y.",["X","Y","X·Y","X+Y"],0,"Absorption law: X+XY=X."],
 ["Canonical forms","A minterm is 1 for:",["Every row","Exactly one input row","All but one row","No row"],1,"A minterm identifies exactly one truth-table row."],
 ["K-maps","A 4-variable K-map group of 8 cells eliminates how many variables?",["1","2","3","4"],2,"A group of 2^3 cells eliminates three variables."],
 ["MUX/DEMUX","How many select bits does a 4-to-1 MUX need?",["1","2","3","4"],1,"log₂4=2 select bits."],
 ["Adders","A half-adder sum output is:",["A AND B","A OR B","A XOR B","A XNOR B"],2,"Sum=A XOR B; carry=A AND B."],
 ["Two's complement","Signed overflow occurs when:",["Carry-out is 1","Same-sign operands yield an opposite-sign result","Signs differ","Result is zero"],1,"Equal-sign operands producing an opposite-sign result indicate overflow."],
 ["Latches/FFs","A D latch is transparent when:",["Clock low only","Enable is active","Reset is active","D changes"],1,"A level-sensitive latch follows D while enabled."],
 ["Counters","A synchronous counter has:",["No flip-flops","A common clock to all flip-flops","Decimal-only states","No combinational logic"],1,"Shared clock updates the state bits together."],
 ["Shift registers","Which register has serial input and parallel outputs?",["SISO","SIPO","PISO","PIPO"],1,"SIPO shifts in serial data and exposes a parallel word."],
 ["Register files","A 2-read/1-write register file can:",["Read two registers and write one in a cycle","Write two and read one","Read one only","Access only PC"],0,"Two read ports supply two operands; one write port updates a destination."],
 ["FSMs","Moore outputs depend on:",["Inputs only","Current state only","Previous output","State and input"],1,"Moore outputs are functions of state."],
 ["SRAM/DRAM","Which memory needs periodic refresh?",["6T SRAM","1T1C DRAM","Flip-flop register","Cache tag"],1,"DRAM capacitor charge leaks and requires refresh."],
 ["Architecture","Basic Von Neumann architecture uses:",["Separate instruction/data memories","Shared instruction/data memory path","No PC","Only cache"],1,"A shared path can create the Von Neumann bottleneck."],
 ["MIPS ISA","Which R-type field selects the operation when opcode=0?",["rs","rt","shamt","funct"],3,"The funct field selects the R-type operation."],
 ["MIPS addressing","For lw $t0,8($s1), effective byte address is:",["8","$s1+8","$t0+8","$s1×8"],1,"Base-plus-offset adds the sign-extended immediate to the base register."],
 ["Pipeline","Classic 5 MIPS stages in order:",["IF, ID, EX, MEM, WB","ID, IF, MEM, EX, WB","IF, EX, ID, WB, MEM","IF, MEM, ID, EX, WB"],0,"Fetch, decode, execute, memory, write-back."],
 ["Data hazards","Forwarding primarily resolves:",["RAW","WAR","WAW","Control"],0,"Forwarding supplies a produced value directly to a dependent instruction."],
 ["CPU performance","CPU time equals:",["IC×CPI×cycle time","CPI×clock rate","IPC×cache size","Clock rate×CPI"],0,"Execution time is instruction count times CPI times cycle time."]
 ],
 n:[
 ["Number systems","Minimum signed value in 8-bit two's complement?","-128","Range is −2⁷ through 2⁷−1; minimum is −128."],
 ["Sign extension","4-bit value 1011 represents what signed decimal value after extension to 8 bits?","-5","1011₂ is −8+2+1=−5; sign extension 11111011 preserves the value."],
 ["Adder/overflow","0111+0001 as 4-bit binary: what unsigned decimal value is the 4-bit result?","8","Result 1000₂ is 8 unsigned; interpreted signed it is −8, so +7+1 overflows."],
 ["MIPS immediate","A signed 16-bit immediate 0xFFF8 represents what decimal value?","-8","Two's-complement 0xFFF8 sign-extends to −8."]
 ],
 m:[
 ["Logic components",["AND: output 1 only if all inputs are 1","XOR: output 1 when inputs differ","MUX: chooses one input to forward","Decoder: activates an output for an input code"],[0,1,2,3]],
 ["Sequential circuits",["D latch: level-sensitive storage","D flip-flop: edge-triggered storage","SIPO: serial input, parallel output","Ripple counter: stages clocked successively"],[0,1,2,3]],
 ["Architecture/ISA",["PC: next-instruction address","IR: fetched instruction","$ra: procedure return address","Harvard: separate instruction/data memories"],[0,1,2,3]]
 ],
 c10:[
 ["Verilog full adder","Write a synthesizable 1-bit full adder with a,b,cin and sum,cout using continuous assignments.","sum=a^b^cin; cout=(a&b)|(a&cin)|(b&cin). A correctly connected structural equivalent is acceptable.","Ports/declarations 2; XOR sum 3; carry-majority equation 3; synthesizable assignments 2."],
 ["MIPS array sum","Write MIPS32 to sum n signed 32-bit words: $a0=base, $a1=n; return sum in $v0.","Initialize $v0=0; loop while count nonzero: lw one word, add to $v0, advance pointer by 4, decrement count, branch back; return via jr $ra. n=0 returns 0.","Initialization/empty case 2; load and stride 2; accumulation 2; loop/termination 2; return convention 2."]
 ],
 c5:[
 ["Verilog 2:1 mux","Using basic gates only, write y=d0 for sel=0 and y=d1 for sel=1.","assign y = (~sel & d0) | (sel & d1);","Ports 1; correct select complement and AND terms 2; OR combination 1; combinational assign 1."],
 ["Verilog D flip-flop","Write a positive-edge D flip-flop with clk,d,q.","always @(posedge clk) q <= d; with q declared reg in Verilog.","Correct edge 2; nonblocking assignment 1; declarations/behavior 2."],
 ["MIPS countdown","Write a MIPS loop that decrements $t0 until zero.","loop: addi $t0,$t0,-1; bne $t0,$zero,loop; then continue. Test before decrement if initial zero is allowed.","Decrement 2; branch condition 2; termination edge case 1."],
 ["Verilog 2-to-4 decoder","Give active-high minterm equations for inputs a,b and outputs y[3:0].","y0=~a&~b; y1=~a&b; y2=a&~b; y3=a&b. A complete case statement is also valid.","Four correct minterms 4; complete combinational assignment 1."]
 ],
 s:[
 ["Draw a 2:1 MUX using gates. Show its truth table and derive the output expression.","Include select cases and Y=S̅D₀+SD₁; explain the inverter and two AND terms feeding an OR."],
 ["Draw a half adder and full adder; compare inputs, outputs and equations.","Half: S=A⊕B, C=AB. Full: S=A⊕B⊕Cin; Cout=AB+ACin+BCin. Explain incoming carry."],
 ["Draw and explain a gated D latch and an edge-triggered D flip-flop. Why are their timing behaviors different?","Contrast level-sensitive transparency with edge sampling; define setup/hold and mention timing consequences."],
 ["Draw a 4-bit synchronous up-counter, give its state sequence and compare with ripple counter.","Show shared clock and sequence 0000…1111→0000; contrast common-clock update with ripple propagation delay."],
 ["Explain Moore versus Mealy FSMs and outline an overlapping 1011 sequence detector.","Compare output dependence; outline states, transitions, overlap-preserving transition, encoding and implementation."],
 ["Explain two's-complement addition and signed overflow using a 4-bit example. Why is carry-out not the test?","Show range and 0111+0001=1000; same-sign inputs yield opposite-sign result; distinguish signed overflow from carry."],
 ["Compare Von Neumann, Harvard and modified Harvard architecture with block diagrams.","Show shared path, separate memories/paths, and unified memory with separate I/D cache paths; compare bottleneck/flexibility."],
 ["Write the CPU-time equation and explain how fewer instructions could still leave a program slower.","CPU time=IC×CPI×cycle time. Define terms; stalls or longer cycle time can outweigh reduced instruction count."]
 ]
},
{
 title:"Set 2 · Pipeline, Hazards & Memory Systems", coverage:"Datapath through virtual memory, caches and coherence",
 q:[
 ["Datapath","Which stage normally computes an R-type arithmetic result?",["IF","ID","EX","WB"],2,"The ALU operates in EX."],
 ["Pipeline registers","Why do pipeline registers carry control bits?",["Store source PDFs","Keep each instruction's later-stage controls with it","Increase opcode width","Remove clocks"],1,"Control travels alongside its instruction."],
 ["Load-use hazard","An immediate consumer after a load may need a stall because:",["Registers are immutable","Loaded data arrives too late for next EX stage","Forwarding is forbidden","Loads skip MEM"],1,"The load value is available later than the dependent EX needs it."],
 ["Branch prediction","A 2-bit predictor improves on a 1-bit predictor by:",["Removing cache misses","Avoiding a flip after one unusual outcome","Fixing RAW hazards","Changing branch targets"],1,"Hysteresis requires repeated contrary outcomes to reverse a strong prediction."],
 ["Amdahl","Amdahl's law limits speedup because:",["Serial work remains","Clock is fixed","CPI is always 1","Caches are shared"],0,"The unaccelerated fraction creates a speedup ceiling."],
 ["Memory hierarchy","Typical fastest-to-slowest order:",["DRAM,L1,registers,SSD","Registers,cache,DRAM,storage","SSD,DRAM,registers,cache","Cache,registers,storage,DRAM"],1,"Smaller on-chip structures are faster; main memory and storage are slower."],
 ["Locality","A program reads consecutive array elements in nearby addresses. This is:",["Temporal locality","Spatial locality","No locality","Conflict locality"],1,"Spatial locality is likely use of nearby addresses."],
 ["Direct-mapped cache","A memory block maps to:",["Any line","Exactly one line","Two lines","A selected victim"],1,"Its index selects one fixed cache line."],
 ["Address fields","Cache tag:",["Identifies block within selected set","Selects byte offset","Stores data","Is opcode"],0,"Tag distinguishes memory blocks mapping to a set."],
 ["Three Cs","The standard cache-miss categories are:",["Capacity, coherence, clock","Compulsory, capacity, conflict","Cache, control, consistency","Code, cycle, capacity"],1,"Compulsory, capacity and conflict misses."],
 ["LRU","LRU evicts the line:",["Loaded first ever","Least recently used","With largest tag","Most recently used"],1,"It evicts the line with the oldest recent use."],
 ["Write-through","A write-through cache:",["Updates cache only","Propagates each write to lower memory","Invalidates all lines","Waits until eviction"],1,"Each write is sent to the next memory level."],
 ["Write-back","A dirty write-back line is written to lower memory:",["On every store","When evicted","Never","On instruction fetch"],1,"Dirty state tracks changes until eviction."],
 ["AMAT","Single-level AMAT equals:",["Hit time + miss rate×miss penalty","Miss rate+hit time×CPI","Hit rate×penalty","CPI×clock rate"],0,"Expected miss cost is added to hit time."],
 ["Virtual memory","A page fault occurs when:",["Instruction decodes","Referenced page needs OS fault handling/not resident","Cache line is dirty","TLB hits"],1,"The OS must resolve a page not currently available for translation/use."],
 ["Page tables","VPN maps through a page-table entry to:",["Cache index","PFN","Byte offset","Opcode"],1,"VPN identifies virtual page; PTE supplies PFN and status/protection."],
 ["TLB","A TLB is a:",["Cache of address translations","DRAM refresh circuit","Instruction decoder","Page register"],0,"It caches VPN-to-PFN mappings."],
 ["MESI","MESI Exclusive means the line is:",["Shared and dirty","Held by one cache and clean","Invalid but modified","Shared dirty"],1,"Exclusive is a sole clean copy; a local write can make it Modified."],
 ["Coherence","Write-invalidate makes other cached copies:",["Invalid","Automatically newer","Permanent","Write-through"],0,"Invalidating copies ensures later readers fetch the updated value."],
 ["Dynamic power","With activity fixed, dynamic CMOS power scales as:",["CVf","CV²f","V/f","C/f²"],1,"P≈αCV²f; voltage is squared." ]
 ],
 n:[
 ["Pipeline timing","10 independent instructions, 5 stages, no stalls: cycles?","14","Cycles=k+n−1=5+10−1=14."],
 ["CPU time","4.8×10⁹ cycles at 2 GHz: execution time in seconds?","2.4","Time=cycles/rate=4.8e9/2e9=2.4 s."],
 ["AMAT","Hit time 1 ns, miss rate 5%, miss penalty 40 ns: AMAT?","3","1+0.05×40=3 ns."],
 ["Cache bits","32-bit addresses; 16 KiB direct-mapped cache; 64-byte lines: index bits?","8","Lines=16384/64=256, index bits=log₂256=8."]
 ],
 m:[
 ["Pipeline stages",["IF: fetch instruction","ID: decode/read registers","EX: ALU/address calculation","MEM: data-memory access"],[0,1,2,3]],
 ["Hazards/remedies",["RAW: forward when possible","Immediate load-use: stall if value is late","Structural conflict: add resource or schedule","Mispredicted branch: flush wrong path"],[0,1,2,3]],
 ["Cache policy",["LRU: evict least-recently used","Write-through: propagate every write","Write-back: write dirty line at eviction","AMAT: hit time plus expected miss cost"],[0,1,2,3]]
 ],
 c10:[
 ["Verilog counter","Write a 4-bit rising-edge synchronous counter with synchronous reset and enable. Reset has priority; otherwise increment only when enabled.","always @(posedge clk) begin if(reset) count<=4'b0000; else if(enable) count<=count+1'b1; end","4-bit state/ports 2; edge/nonblocking 2; reset priority 2; enable hold 2; modulo-16 increment 2."],
 ["MIPS count matches","Count n signed words equal to target: $a0=base,$a1=n,$a2=target; return count in $v0.","Initialize $v0=0; load each word; compare with target; increment count if equal; advance pointer by 4; decrement remaining n and loop; handle n=0.","Initialization 2; load/stride 2; comparison 2; count update 2; termination 2."]
 ],
 c5:[
 ["Verilog 4:1 mux","Write a combinational 4:1 mux using d[3:0],sel[1:0],y.","Use case(sel) for 00→d0, 01→d1, 10→d2, 11→d3; assign a default.","Combinational block 1; all selects 3; default/no latch 1."],
 ["Verilog SISO","Write a 4-bit SISO register shifting right and inserting serial input at MSB.","always @(posedge clk) q <= {serial_in,q[3:1]};","Storage 1; edge/nonblocking 1; direction/insertion 2; serial output end 1."],
 ["MIPS array loop","Loop body: load word at $t0, add to $v0, advance pointer, decrement $t1 and repeat until zero.","lw $t2,0($t0); add $v0,$v0,$t2; addi $t0,$t0,4; addi $t1,$t1,-1; bne $t1,$zero,loop.","Load/add 2; stride 1; decrement and branch 2."],
 ["Verilog DFF enable","Write a positive-edge D flip-flop with synchronous reset and enable; disabled means hold.","always @(posedge clk) if(reset) q<=1'b0; else if(enable) q<=d;","Edge/nonblocking 2; reset priority 1; enable/load 1; hold 1."]
 ],
 s:[
 ["Draw the 5-stage pipeline and explain what each stage and pipeline register carries.","IF fetch; ID decode/read; EX execute/address; MEM access; WB write. Show the four interstage registers carrying instruction values and controls."],
 ["Explain RAW, WAR, WAW, structural and control hazards. Why is RAW central in simple in-order MIPS?","Define all; in-order issue/writeback prevents classic WAR/WAW; RAW is true dependency; describe resource/control conflicts."],
 ["Use a timing diagram to explain forwarding priority and load-use stall. Why can forwarding not remove every stall?","Prefer newer EX/MEM over MEM/WB; load data arrives late for immediate dependent EX, requiring a classic one-cycle stall."],
 ["Explain branch misprediction, flush and static not-taken prediction with a pipeline diagram.","Show wrong-path younger instructions discarded, resolution point, restart at target/fall-through; cost depends on decision stage."],
 ["Explain tag/index/offset for a set-associative cache.","Offset selects byte, index selects set, tag identifies matching block; compare candidate tags/valid bits."],
 ["Compare write-through/write-back and write-allocate/no-write-allocate.","Define the two independent choices; explain traffic, dirty-bit and eviction behavior; contrast allocation on write miss."],
 ["Draw virtual-to-physical translation through a TLB/page table; explain TLB miss versus page fault.","VPN lookup; page-table walk on TLB miss; PFN+unchanged offset; OS loads/maps absent page then retries."],
 ["Explain MESI states and a two-core write-invalidate example.","Define M/E/S/I; writer obtains ownership and invalidates other copies; line becomes Modified; subsequent coherence action supplies data."]
 ]
},
{
 title:"Set 3 · Integrated Architecture & Performance", coverage:"Mixed cumulative questions across the complete MCA Endsem syllabus",
 q:[
 ["Logic gates","XOR outputs 1 when:",["Both inputs 0","Inputs equal","Inputs differ","Both inputs 1"],2,"XOR is true for unequal bits."],
 ["DeMorgan","(A·B)' equals:",["A'·B'","A'+B'","A+B","A·B'"],1,"DeMorgan: (AB)'=A'+B'."],
 ["SOP/POS","Canonical SOP is formed from:",["Maxterms where F=0","Minterms where F=1","Clock states","Only complemented variables"],1,"Canonical SOP lists minterms for rows where output is one."],
 ["NAND/NOR","A NOR gate with tied inputs acts as:",["Buffer","NOT","AND","XOR"],1,"NOR(A,A)=¬A."],
 ["Sequential logic","A flip-flop usually samples on:",["Active clock edge","Every input change","Whole clock level","Power-up only"],0,"Flip-flops are edge-triggered; latches are level-sensitive."],
 ["RISC vs CISC","Which is characteristic of the RISC load/store design used by MIPS?",["Arithmetic instructions directly access memory","Only load/store instructions access data memory","Instructions are variable length","One instruction performs a string copy"],1,"MIPS arithmetic operates on registers; lw/sw access memory."],
 ["FSMs","A Mealy output can respond to:",["Input change in a state","State only","Refresh","Clock frequency only"],0,"Mealy output depends on state and current input."],
 ["Architecture","Von Neumann bottleneck mainly comes from:",["Shared instruction/data transfer path","Too many registers","Harvard has no memory","PC cannot increment"],0,"Instruction fetch and data access contend for a shared path."],
 ["Chip implementation","In the lecture, physical design turns a chip design into:",["A transistor layout meeting timing and power targets","A page table","A branch predictor table","An instruction set manual"],0,"The lecture describes physical design as producing a transistor layout that meets timing and power targets."],
 ["MIPS registers","Which register receives the return address after jal?",["$sp","$ra","$gp","$zero"],1,"jal writes the return address to $ra."],
 ["MIPS immediates","A negative I-type arithmetic immediate is extended using:",["Zero extension","Sign extension","Shift left 16","Drop sign bit"],1,"Sign extension preserves a negative two's-complement value."],
 ["Pipeline throughput","Ideal steady-state throughput of a full k-stage pipeline is about:",["One instruction per cycle","k instructions/cycle","One every k cycles","Zero latency"],0,"After fill, an ideal pipeline completes one instruction each cycle; single-instruction latency is still multiple cycles."],
 ["Forwarding","When EX/MEM and MEM/WB both match a source, prefer:",["Older MEM/WB","Newer EX/MEM","Neither","Register file always"],1,"EX/MEM has the most recent produced value."],
 ["Control hazards","A misprediction flushes:",["Only the branch","Younger wrong-path instructions","All cache lines","All registers"],1,"Wrong-path instructions are discarded and fetch restarts correctly."],
 ["Amdahl","Amdahl's law calculates:",["Speedup limited by serial fraction","Tag width","FSM outputs","Signed range"],0,"It combines parallelizable and serial portions."],
 ["Cache misses","A compulsory miss is also known as:",["Cold-start miss","Conflict miss","Capacity miss","Dirty miss"],0,"The first reference to a block is a compulsory/cold miss."],
 ["Architecture security","According to the lecture, Spectre made which concern a first-class architecture goal?",["Security","Instruction density","DRAM refresh","Cache replacement"],0,"The lecture says security became a first-class architecture goal after Spectre; it does not detail mitigations."],
 ["MESI","Modified state means a line is:",["Clean/shared","Valid, exclusive and dirty","Invalid","Clean/absent"],1,"Modified is valid, dirty, and held exclusively by that cache."],
 ["Parallelism","SIMD means:",["One instruction across multiple data values","Many instructions on one scalar","One thread per cache line","Sequential decode"],0,"SIMD applies one operation across vector lanes."],
 ["Accelerators","A TPU is especially designed to accelerate:",["Matrix/tensor operations","Branch prediction only","Disk I/O","Keyboard input"],0,"TPUs use hardware designed for tensor/matrix workloads."]
 ],
 n:[
 ["Amdahl's law","p=0.8 parallelizable; 4 processors: ideal speedup to 2 decimals?","2.5","S=1/((1−p)+p/N)=1/(0.2+0.8/4)=2.50."],
 ["TLB EAT","TLB hit rate 90%, lookup 10 ns, memory 100 ns; miss requires page-table read plus data read. EAT?","120","Hit=110 ns; miss=210 ns; EAT=.9(110)+.1(210)=120 ns."],
 ["Dynamic power","Voltage 1.2 V→1.0 V; all else including frequency fixed. New/old power to 3 decimals?","0.694","P∝V²; ratio=(1/1.2)²=0.6944≈0.694."],
 ["Cache tag width","16-bit addresses; direct-mapped cache 32 B, block 4 B. Tag width?","11","8 lines gives 3 index bits; 4-byte block gives 2 offset bits; tag=16−3−2=11."]
 ],
 m:[
 ["Performance formulas",["CPU time: IC×CPI×cycle time","Amdahl: serial fraction limits speedup","AMAT: hit time+miss rate×penalty","Dynamic power: αCV²f"],[0,1,2,3]],
 ["Memory terms",["VPN: virtual page identifier","PFN: physical frame identifier","TLB: translation cache","Page offset: unchanged through translation"],[0,1,2,3]],
 ["Parallel hardware",["ILP: overlap independent instructions","SIMD: one instruction across data lanes","GPU: many throughput-oriented cores","TPU: tensor/matrix accelerator"],[0,1,2,3]]
 ],
 c10:[
 ["Verilog ripple-carry adder","Write a structural 4-bit ripple-carry adder using four full-adder instances; a,b,cin in; sum,cout out.","Create carry wire c[4:0], assign c[0]=cin; for i=0..3 instantiate FA(a[i],b[i],c[i],sum[i],c[i+1]); cout=c[4].","Ports/carry chain 2; four correct slices 4; outputs 2; structural/synthesizable style 2."],
 ["MIPS procedure","Write sum_array(base,n) for 32-bit words, returning in $v0 and correctly returning to caller.","Initialize result/pointer/count; loop lw/add/advance by 4/decrement; n=0 returns zero; jr $ra. If the procedure calls another, save/restore $ra and any callee-saved registers changed.","Calling convention 2; loop/bounds 2; load/stride 2; accumulation 2; state preservation when needed 2."]
 ],
 c5:[
 ["Verilog SR latch","Give cross-coupled NOR equations for active-high SR latch and state forbidden input.","Q=~(R|Qbar); Qbar=~(S|Q). S=R=1 drives both outputs low and is forbidden/invalid.","Equations 3; active-high set/reset 1; forbidden condition 1."],
 ["Verilog SIPO","Write 4-bit serial-in parallel-out register shifting left, serial input enters bit 0.","always @(posedge clk) q <= {q[2:0],serial_in};","Width/edge block 2; direction/input 2; nonblocking assignment 1."],
 ["MIPS signed branch","Branch to less when signed $t0<$t1; otherwise continue.","slt $t2,$t0,$t1; bne $t2,$zero,less.","Signed slt 3; branch on result 2."],
 ["Verilog Moore output","Write combinational done output high only when FSM state is DONE.","Default done=0; case(state): DONE: done=1; default: done=0; endcase in always @(*).","Depends only on state 2; DONE condition 2; complete default/no latch 1."]
 ],
 s:[
 ["Draw a 4-variable K-map; explain adjacency, wrap-around and power-of-two groups.","Use Gray-coded rows/columns; edges wrap; groups have 1,2,4,8… cells; variables changing within a group cancel."],
 ["Build a full adder from two half adders and an OR gate. Derive sum and carry.","s1=A⊕B,c1=AB; S=s1⊕Cin,c2=s1Cin; Cout=c1+c2=AB+ACin+BCin."],
 ["Compare SRAM and DRAM cell operation, explain temporal and spatial locality, and why a memory hierarchy is needed.","6T SRAM stores state/no refresh; 1T1C DRAM stores charge/refresh. Temporal locality is reuse of recent locations; spatial locality accesses nearby locations. Hierarchy balances speed, density and cost."],
 ["Compare direct-mapped, set-associative and fully associative caches, including address fields.","Placement: one line, one of set, any line; index selects set, tag compares block, offset selects byte; discuss conflicts/replacement."],
 ["Explain branch prediction and why a branch-heavy loop can increase CPI despite fewer instructions.","Prediction chooses path; misprediction flushes wrong-path work; penalty cycles increase effective CPI."],
 ["Draw MIPS I-type format and explain fields plus sign extension of negative offset.","Opcode 6, rs 5, rt 5, immediate 16; define fields; sign-extend offset for address/arithmetic semantics."],
 ["Explain dynamic power and tradeoffs among voltage, frequency, multicore, GPU and TPU.","P≈αCV²f; voltage square effect; frequency/heat; accelerator fits workload; compare parallel execution types."],
 ["Why do additional cores give diminishing speedup? State Amdahl's law and practical limits.","S=1/((1−p)+p/N); serial ceiling; synchronization, communication and memory contention reduce real speedup."]
 ]
}
];
const root=document.querySelector('#mockPaper');
const $=s=>document.querySelector(s);
const section=(title,note)=>{const e=document.createElement('section');e.className='mock-block';const h=document.createElement('h3');h.textContent=title;e.appendChild(h);if(note){const p=document.createElement('p');p.className='mock-directions';p.textContent=note;e.appendChild(p)}root.appendChild(e);return e};
function revealButton(answer,label){const b=document.createElement('button');b.type='button';b.className='btn mock-reveal';b.textContent=label;const a=document.createElement('div');a.className='mock-answer';a.hidden=true;a.textContent=answer;b.onclick=()=>a.hidden=!a.hidden;return [b,a]}
function renderMock(){
 const m=Mocks[activeMock];root.innerHTML='';$('#mockSummary').textContent=m.title+' · 100 marks · '+m.coverage+' · Objective 40 · Coding choose one 20-mark option · Subjective 40';
 const obj=section('A. Objective · 40 marks','Part I: 20 MCQs × 1 mark = 20. Part II: 4 numericals × 2 = 8. Part III: 3 matching questions × 4 = 12.');
 const h=document.createElement('h4');h.textContent='Part I · MCQs (20 × 1 = 20 marks)';obj.appendChild(h);
 m.q.forEach((q,i)=>{const d=document.createElement('article');d.className='mock-q mock-mcq';d.dataset.correct=q[3];const t=document.createElement('div');t.className='mock-q-title';t.textContent='Q'+(i+1)+'. '+q[1];const chip=document.createElement('span');chip.className='mock-topic';chip.textContent=q[0];t.appendChild(chip);d.appendChild(t);const opts=document.createElement('div');opts.className='mock-options';q[2].forEach((x,j)=>{const l=document.createElement('label'),r=document.createElement('input'),sp=document.createElement('span');r.type='radio';r.name='set'+activeMock+'q'+i;r.value=j;sp.textContent=String.fromCharCode(65+j)+'. '+x;l.append(r,sp);opts.appendChild(l)});d.appendChild(opts);const f=document.createElement('div');f.className='mock-feedback';f.hidden=true;f.textContent='Answer: '+String.fromCharCode(65+q[3])+'. '+q[2][q[3]]+' '+q[4];d.appendChild(f);obj.appendChild(d)});
 const nb=section('Part II · Numericals (4 × 2 = 8 marks)','Enter each final answer. Submit the objective section to check; use the solution control to see the working.');
 m.n.forEach((q,i)=>{const d=document.createElement('article');d.className='mock-q mock-num';const t=document.createElement('div');t.className='mock-q-title';t.textContent='Q'+(i+1)+'. '+q[1];const c=document.createElement('span');c.className='mock-topic';c.textContent=q[0];t.appendChild(c);const input=document.createElement('input');input.type='text';input.placeholder='Final answer';input.setAttribute('aria-label','Numerical '+(i+1)+' answer');d.append(t,input);const [b,a]=revealButton('Answer: '+q[2]+'. '+q[3],'Show solution');d.append(b,a);d.dataset.answer=q[2].toLowerCase().replace(/[\s,]/g,'');nb.appendChild(d)});
 const mb=section('Part III · Match the Following (3 × 4 = 12 marks)','Match the four terms in each question. Each correct pair earns 1 mark.');
 m.m.forEach((q,i)=>{const d=document.createElement('article');d.className='mock-q mock-match';const t=document.createElement('div');t.className='mock-q-title';t.textContent='Q'+(i+1)+'. '+q[0];d.appendChild(t);const defs=q[1].map(x=>x.slice(x.indexOf(':')+1).trim()),terms=q[1].map(x=>x.slice(0,x.indexOf(':')).trim()),shuffled=defs.slice().reverse();terms.forEach((term,j)=>{const row=document.createElement('label');row.className='mock-match-row';const name=document.createElement('span');name.textContent=String.fromCharCode(65+j)+'. '+term;const sel=document.createElement('select');sel.setAttribute('aria-label','Match question '+(i+1)+' '+term);sel.dataset.correct=3-q[2][j];const z=document.createElement('option');z.value='';z.textContent='Choose a description';sel.appendChild(z);shuffled.forEach((desc,k)=>{const o=document.createElement('option');o.value=k;o.textContent=String.fromCharCode(49+k)+'. '+desc;sel.appendChild(o)});row.append(name,sel);d.appendChild(row)});const key='Key: '+terms.map((x,j)=>x+' → '+defs[q[2][j]]).join('; ');const [b,a]=revealButton(key,'Show matching key');d.append(b,a);mb.appendChild(d)});
 const actions=document.createElement('div');actions.className='mock-actions';const check=document.createElement('button');check.className='btn primary';check.type='button';check.textContent='Check objective answers';const reset=document.createElement('button');reset.className='btn';reset.textContent='Reset this set';reset.type='button';reset.onclick=renderMock;const score=document.createElement('span');score.className='mock-score';score.setAttribute('aria-live','polite');check.onclick=()=>{let mc=0,num=0,matching=0;root.querySelectorAll('.mock-mcq').forEach(q=>{const r=q.querySelector('input:checked'),correct=r&&Number(r.value)===Number(q.dataset.correct);q.classList.toggle('correct',!!correct);q.classList.toggle('incorrect',!!r&&!correct);q.querySelector('.mock-feedback').hidden=!r;if(correct)mc++});root.querySelectorAll('.mock-num').forEach(q=>{const raw=q.querySelector('input').value.trim().toLowerCase().replace(/[\s,]/g,'');const v=Number(raw),expected=Number(q.dataset.answer),places=(q.dataset.answer.split('.')[1]||'').length,tol=places?Math.pow(10,-places)/2+1e-9:1e-9;if(raw&&Number.isFinite(v)&&Math.abs(v-expected)<=tol){num+=2;q.classList.add('correct');q.classList.remove('incorrect')}else if(v){q.classList.add('incorrect');q.classList.remove('correct')}});root.querySelectorAll('.mock-match').forEach(q=>q.querySelectorAll('select').forEach(x=>{if(x.value!==''&&Number(x.value)===Number(x.dataset.correct))matching++}));score.textContent='Objective: '+mc+'/20 MCQs + '+num+'/8 numericals + '+matching+'/12 matches = '+(mc+num+matching)+'/40'};actions.append(check,reset,score);obj.appendChild(actions);
 const cb=section('B. Coding · 20 marks','Choose ONE format only: Option A = 2 questions × 10 marks, OR Option B = 4 questions × 5 marks.');
 const coding=(title,questions,marks)=>{const group=document.createElement('div');group.className='mock-code-choice';const h=document.createElement('h4');h.textContent=title;group.appendChild(h);questions.forEach((q,i)=>{const d=document.createElement('article');d.className='mock-q';const t=document.createElement('div');t.className='mock-q-title';t.textContent='Q'+(i+1)+' · '+marks+' marks · '+q[0]+': '+q[1];const area=document.createElement('textarea');area.className='mock-write';area.placeholder='Write your code here';const [b,a]=revealButton(q[2]+' Marking guide: '+q[3],'Show reference answer and marking guide');d.append(t,area,b,a);group.appendChild(d)});cb.appendChild(group)};
 coding('Option A · Two 10-mark questions',m.c10,10);const or=document.createElement('h4');or.className='mock-or';or.textContent='OR';cb.appendChild(or);coding('Option B · Four 5-mark questions',m.c5,5);
 const sb=section('C. Subjective · 8 × 5 = 40 marks','Answer all eight. Use labelled circuit/block diagrams wherever requested. Open the marking outline after attempting.');
 m.s.forEach((q,i)=>{const d=document.createElement('article');d.className='mock-q';const t=document.createElement('div');t.className='mock-q-title';t.textContent='Q'+(i+1)+' · 5 marks. '+q[0];const area=document.createElement('textarea');area.className='mock-write';area.placeholder='Write your answer here';const [b,a]=revealButton(q[1],'Show marking outline');d.append(t,area,b,a);sb.appendChild(d)});
}
$('#mockBtn').addEventListener('click',()=>{renderMockTabs();renderMock();window.openMcaMockTests()});
$('#printMockBtn').addEventListener('click',()=>window.print());
let activeMock=0;
function renderMockTabs(){const root=document.querySelector('.mock-set-tabs');root.innerHTML='';Mocks.forEach((m,i)=>{const b=document.createElement('button');b.type='button';b.className='btn'+(i===activeMock?' active':'');b.setAttribute('role','tab');b.setAttribute('aria-selected',String(i===activeMock));b.textContent=m.title;b.onclick=()=>{activeMock=i;renderMockTabs();renderMock();scrollTo(0,0)};root.appendChild(b)})}
renderMockTabs();

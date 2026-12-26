"""Build a portable, offline Ontario math tutor. Python 3.9+, no dependencies."""
from pathlib import Path
import json, random, math
from fractions import Fraction
from itertools import product
root=Path(__file__).parent
random.seed(534)
r=random.randint
pick=random.choice
def make(g,k,l):
    high=g==5
    n=10**(l+high)
    a,b=r(n//2,n-1),r(2,9)
    x,y=r(2,5+l),r(2,4+l)
    def q(prompt,answer,steps,kind='num',options=None,unit='',traps=None,visual=''):
        return dict(p=prompt,a=answer,s=steps,t=kind,o=options or [],u=unit,m=traps or {},v=visual)
    def choice(prompt,ans,others,why):
        opts=list(dict.fromkeys([str(ans)]+list(map(str,others))))
        random.shuffle(opts)
        return q(prompt,str(ans),why,'choice',opts)
    if k=='Place value':
        a=r(n,10*n-1)
        d=pick([i for i in range(l+high+1) if a//10**i%10])
        v=a//10**d%10
        name=['ones','tens','hundreds','thousands','ten-thousands'][d]
        return q(f'What is the value of the digit in the {name} place in {a:,}?',v*10**d,f'Count {d+1} places from the right. The digit is {v}. Multiply by {10**d:,} to find its value.')
    if k=='Rounding':
        a=r(n,10*n-1)
        z=10**l
        return q(f'Round {a:,} to the nearest {z:,}.',(a+z//2)//z*z,f'The lower multiple is {a//z*z:,}. The midpoint is {a//z*z+z//2:,}. At or above it, round up. Below it, round down.')
    if k=='Addition & subtraction':
        v=r(2,a-1)
        if l==3:return q(f'A library has {a:,} books. It receives {v:,} and lends out {b}. How many remain?',a+v-b,f'First add the delivery to get {a+v:,}. Then subtract {b} borrowed books.')
        return q(f'{a:,} − {v:,} = ?',a-v,f'Count up from {v:,} to {a:,}. Check by adding the difference to {v:,}.',traps={a+v:'You added. Find the difference instead.'})
    if k=='Multiplication':
        a=r(2,10) if l==1 else r(12,99 if l==2 or high else 999)
        if high and l==3:b=r(11,29)
        c=a//2
        return q(f'{a} × {b} = ?' if l<3 else f'Each of {b} boxes holds {a} pencils. How many pencils altogether?',a*b,f'Split {a} into {c} and {a-c}. The two products are {c*b} and {(a-c)*b}. Add them.',traps={a+b:'These are equal groups. Multiply instead of adding.'},visual=f'{a} groups of {b}')
    if k=='Division':
        z=r(2,[0,10,40,100][l])
        if high and l==3:b=r(11,20);z=r(12,45)
        return q(f'{z*b} ÷ {b} = ?',z,f'Find the missing factor in {b} × □ = {z*b}. Try {z//2} groups first. They use {b*(z//2)}. Divide the rest and add the group counts.')
    if k=='Fractions':
        d=pick([3,4,5] if l==1 else [4,6,8,10,12])
        z=r(1,d-1)
        if l==3:
            return q(f'Shade a fraction equal to {2*z}/{2*d}.',z,f'Divide both numbers by 2. Shade {z} of the {d} equal parts.','shade',d)
        return q(f'Shade {z}/{d} of the strip.',z,f'The bottom number means {d} equal parts. The top number tells you to shade {z}.','shade',d)
    if k=='Decimals':
        d=100 if high and l>1 else 10
        z=r(1,d-1)
        if l==3:
            return q(f'Write {z}/{d} as a decimal.',z/d,f'Divide {z} by {d}. Move the decimal point {len(str(d))-1} place(s) left.')
        return q(f'Mark {z/d} on the number line. Each step is {1/d}.',z,f'Start at {z//10*10/d}. Count {z%10} more steps to the right.','line',[z//10*10,d])
    if k=='Percentages':
        z=pick([[50,25,75],[10,20,30,40,80],[5,15,35,45,65,95]][l-1])
        f=Fraction(z,100)
        return q(f'What percentage is equal to {f}?',z,f'Multiply both parts by {100//f.denominator} to get {z}/100. Percent means out of 100.',unit='%')
    if k=='Rates':
        z=l*2
        return q(f'{z} notebooks cost ${z*b}. At the same rate, what do {z+x} cost?',(z+x)*b,f'Divide ${z*b} by {z} to find the price of one notebook. Multiply ${b} by {z+x}.',unit='CAD')
    if k=='Patterns':
        seq=[x+b*i+(i*i if high and l==3 else 0) for i in range(6)]
        return q(',  '.join(map(str,seq[:4]))+',  □,  '+str(seq[5]),seq[4],f'The jumps are {", ".join(str(j-i) for i,j in zip(seq,seq[1:]))}. Add the fourth jump to {seq[3]}.')
    if k=='Equations':
        return q(f'{b} × □ + {x} = {b*y+x}' if l>1 else f'□ + {x} = {y+x}',y,f'Subtract {x} from each side.'+(f' Then divide {b*y} by {b}.' if l>1 else ' Check by adding back.'))
    if k=='Inequalities':
        return q(f'Select every number that makes □ + {x} < {x+y} true.',[y-2,y-1],f'Subtract {x} from both sides. Choose only numbers smaller than {y}.','multi',list(range(y-2,y+3)))
    if k=='Coding':
        c=l+1
        return q(f'Start at {x}. Repeat {c} times: [add {b}, then subtract 1]. Where do you finish?',x+c*(b-1),f'One loop changes the value by {b-1}. Multiply by {c}, then add the starting value {x}.')
    if k=='Modelling':
        return q(f'{x*b+y} students need a ride. Each van holds {b} students. What is the fewest vans needed?',math.ceil((x*b+y)/b),f'Divide by {b}. There are {(x*b+y)//b} full vans and {y%b} extra students. Add one van only if anyone remains.')
    if k=='Graphs':
        vals=random.sample(range(1,6+2*l),3)
        return q(f'Set the bar heights to show books read. Jo read {vals[0]}, Sam read {vals[1]} and Ella read {vals[2]}.',vals,'Read each name. Match the top of its bar to the number of books.','bars',['Jo','Sam','Ella'])
    if k=='Data':
        vals=[x,x,b,y,x]
        random.shuffle(vals)
        if high and l>1:
            vals[-1]+=(-sum(vals))%5
            return q(f'Find the mean of {", ".join(map(str,vals))}.',sum(vals)//5,f'Add all five values to get {sum(vals)}. Divide by 5.')
        return q(f'Find the mode of {", ".join(map(str,vals))}.',x,f'Count how often each number appears. {x} occurs {vals.count(x)} times, more than any other value.')
    if k=='Probability':
        if high:
            return q(f'A bag has {x} blue and {y} red beads. What fraction of the beads are blue?',f'{x}/{x+y}',f'Count {x} blue beads out of {x+y} total beads.','fraction')
        return choice(f'A bag holds {x} blue and {y} red beads. Which colour is more likely on a random draw?',('Blue' if x>y else 'Red' if y>x else 'Equally likely'),['Blue','Red','Equally likely'],f'Compare {x} with {y}. More beads of a colour give it a greater chance.')
    if k=='Area':
        w=2*x
        if high and l>1:
            return q(f'A triangle has base {w} cm and perpendicular height {y} cm. Find its area.',x*y,f'Two copies form a parallelogram of area {w*y} cm². Divide by 2.',unit='cm²',traps={w*y:'You found the whole parallelogram. A triangle takes half.'})
        return q(f'A rectangle is {w} cm long and {y} cm wide. What is its area?',w*y,f'Count {y} rows of {w} unit squares. Multiply {w} × {y}.',unit='cm²',traps={2*(w+y):'That is the perimeter. Count squares inside instead.'},visual=[w,y])
    if k=='Perimeter':
        return q(f'How much fencing surrounds a {x} m by {b} m rectangular garden?',2*(x+b),f'Add all four edges. {x} + {b} + {x} + {b} = {2*(x+b)}.',unit='m',visual=[x,b])
    if k=='Measurement':
        return q(f'Convert {x} m and {b*l} cm to centimetres.',100*x+b*l,f'{x} metres is {100*x} centimetres. Add the remaining {b*l} centimetres.',unit='cm')
    if k=='Angles':
        deg=r(1,17)*10
        if high:return q('Move the ray to make an angle of '+str(deg)+'°.',deg,'Start at zero on the right and count anticlockwise in steps of 10°.','angle')
        return choice(f'An angle is {("smaller than" if deg<90 else "exactly" if deg==90 else "larger than")} a right angle and less than a straight angle. What kind is it?', 'Acute' if deg<90 else 'Right' if deg==90 else 'Obtuse',['Acute','Right','Obtuse'],'Compare to a square corner. Acute is smaller, right matches it and obtuse is larger but less than 180°.')
    if k=='Coordinates':
        x,y=r(1,5),r(1,5)
        return q(f'Plot ({x}, {y}) on the grid.',f'{x},{y}',f'From the origin move {x} steps right and {y} steps up.','grid')
    if k=='Shapes':
        pairs=[('three sides','Triangle'),('four equal sides and four right angles','Square'),('five sides','Pentagon'),('six sides','Hexagon'),('eight sides','Octagon')]
        prop,ans=pick(pairs)
        return choice(f'Which shape has {prop}?',ans,[v for _,v in pairs],f'Draw a closed outline with {prop}. Trace its edges once to check.')
    if k=='Money':
        z=pick([25,50,75,100])*l+pick([5,10,25,50])
        return q(f'Build ${z/100:.2f} with Canadian coins.',z,f'Start with {z//100} dollars. Make the other {z%100} cents with quarters, dimes or nickels.','coins')
    if k=='Budgeting':
        return q(f'You have ${x*10}. You spend ${x} on lunch and ${b} on supplies. How much is left?',9*x-b,f'Your expenses total ${x+b}. Subtract this from ${x*10}.',unit='CAD')
    if k=='Error detective':
        bad=x*b+1
        return choice(f'Lee wrote {x} × {b} = {bad}. Find the error.', 'One too many',['One too few','Correct as written'],f'Count {x} groups of {b}. You get {x*b}, one less than {bad}.')
    if k=='Reasoning':
        if l==1:
            return choice(f'Which number does not belong with the multiples of {b}?',b*x+1,[b*x,b*(x+1),b*(x+2)],f'Divide each by {b}. Only {b*x+1} leaves a remainder.')
        if l==2:
            return choice(f'Why is {x} × {b+1} equal to {x*b} + {x}?',f'It adds one more group of {x}.',[f'It adds {b} groups of 1. ' if b!=x else 'It doubles the product.','It subtracts one group.'],f'Split {b+1} into {b} and 1. Multiply both by {x}.')
        return choice('An even whole number divided by 2 is even. How often is this true?', 'Sometimes',['Always','Never'],'8 ÷ 2 gives 4, but 6 ÷ 2 gives 3. Both results are possible.')
    if k=='Estimation':
        x=r(11,44)*l;y=r(11,44)*l
        return q(f'Round each number to the nearest ten, then estimate {x} + {y}.',((x+5)//10+(y+5)//10)*10,f'Round to {(x+5)//10*10} and {(y+5)//10*10}. Add these friendly numbers.')
    if k=='Factor pairs':
        z=x*y
        return q(f'Give two whole numbers that multiply to {z}.',z,f'One possibility is {x} × {y}. You can also try other factors.','pair')
    if k=='Ordering':
        vals=sorted(random.sample(range(1,n*10),4))
        return q('Arrange these numbers from least to greatest. Start with '+str(vals[0])+'.',vals,'Compare the leftmost different digits first.','sort',random.sample(vals,4))
    if k=='Matching':
        vals=random.sample(range(2,10),3)
        return q(f'Match each group count to its total. Each group has {b} items.',[v*b for v in vals],f'Multiply each group count by {b}.','match',vals)
    if k=='Solution steps':
        steps=[f'Add {x} and {y}',f'Multiply {x+y} by {b}',f'Subtract 1 from {(x+y)*b}']
        return q(f'Put the steps for ({x} + {y}) × {b} − 1 in order.',steps,f'Work inside the brackets first, then multiply, then subtract to get {(x+y)*b-1}.','sort',random.sample(steps,3))
    if k=='Missing information':
        return choice(f'A class buys {x} identical bags of apples. What else do you need to find the total cost?', 'Price per bag',['Colour of apples','Number of students'],f'Multiply the price of one bag by {x}.')
    raise ValueError(k)
notes="""B1|Place value|Each place is ten times its neighbour on the right.|Start at the ones.|Multiply the digit by its place value.|In 352, the 5 means 50.
B1|Rounding|Find the closest multiple.|Locate the multiples on either side.|At the midpoint or higher, go up.|65 rounds to 70 to the nearest ten.
B2|Addition & subtraction|Add to combine. Subtract to take away.|Line up the ones, tens and hundreds.|Work right to left, regrouping as needed.|42 − 18 = 24 because 24 + 18 = 42.
B2|Multiplication|Multiply to count equal groups.|Split one factor into two friendly parts.|Multiply each part and add.|13 × 4 = 40 + 12 = 52.
B2|Division|Division shares a total equally.|Look for a missing factor.|Multiply your result by the divisor to check.|36 ÷ 4 = 9 because 9 × 4 = 36.
B1|Fractions|Fractions describe equal parts.|The bottom number counts all parts.|The top number counts shaded parts.|2/4 covers the same amount as 1/2.
B1|Decimals|Ten tenths make one whole.|Read the size of one step.|Count steps from the starting label.|3/10 is three tenths, written 0.3.
B1|Percentages|Percent means per hundred.|Find what multiplies the denominator to 100.|Multiply the numerator by the same number.|1/4 = 25/100 = 25%.
B2|Rates|A unit rate gives the cost for one.|Divide cost by quantity.|Multiply by the new quantity.|If two cost $6, each costs $3.
C1|Patterns|A pattern follows a rule.|Find changes between neighbours.|Check whether jumps stay equal or grow.|2, 5, 8 increases by 3.
C2|Equations|Both sides must balance.|Undo addition by subtraction on both sides.|Undo multiplication by division.|3 × □ + 2 = 14 gives 3 × □ = 12, so □ = 4.
C2|Inequalities|The open side faces the larger value.|Replace the box with a number.|Check each option separately.|For □ < 3, 1 and 2 work. 3 does not.
C3|Coding|A loop repeats instructions.|Find the effect of one loop.|Apply that change the requested number of times.|Starting at 1, adding 3 twice gives 7.
C4|Modelling|Use math to make real decisions.|Divide the total into groups.|Check whether anyone still needs a seat.|11 people need 3 cars with 5 seats each.
D1|Graphs|Bar height shows quantity.|Read the label under each bar.|Match its top to the correct value.|For 4 books, set the bar to 4.
D1|Data|The mode occurs most often.|Count how often each value appears.|For a mean, add all values and divide by their count.|For 2, 2, 5 the mode is 2 and the mean is 3.
D2|Probability|A larger share gives a greater chance.|Count favourable outcomes.|Compare with all possible outcomes.|1 blue bead among 4 gives a chance of 1/4.
E2|Area|Area counts square units inside a shape.|Multiply rectangle length by width.|Count rows of squares to check.|A 6 cm by 2 cm rectangle covers 12 cm².
E2|Perimeter|Perimeter measures distance around a shape.|Count all four edges.|Double the sum of rectangle length and width.|A 6 m by 2 m rectangle has perimeter 16 m.
E2|Measurement|1 metre equals 100 centimetres.|Convert metres to centimetres.|Add quantities in the same units.|2 m and 4 cm is 204 cm.
E2|Angles|A square corner measures 90°.|Acute angles are smaller than 90°.|Obtuse angles lie between 90° and 180°.|120° is obtuse.
E1|Coordinates|An ordered pair gives a position.|Start at (0, 0) on the lower left.|Go across first and then up.|For (2, 3), go right 2 and up 3.
E1|Shapes|Polygons have straight sides.|Count each edge once.|Look for equal lengths and square corners.|A pentagon has five sides.
F1|Money|A Canadian dollar is 100 cents.|Try larger coins first.|A quarter is 25¢, a dime 10¢ and a nickel 5¢.|$1.35 is a loonie, a quarter and a dime.
F1|Budgeting|A budget plans how to use money.|Add your expenses.|Subtract costs from available funds.|With $20, spending $8 and $3 leaves $9."""
notes+='\n'+('B2|Error detective|Check a claim by doing the calculation yourself.|Count equal groups.|Compare with the claimed result.|3 × 4 is 12, so 13 is one too many.\nB2|Reasoning|Check a rule by trying examples.|Look for a case that works.|Try a case that fails.|One counterexample disproves an always claim.\nB2|Estimation|Round to make a calculation easier.|Round each amount separately.|Then add the rounded numbers.|19 + 32 is about 20 + 30.\nB2|Factor pairs|A product can have several factor pairs.|Try a small whole number.|Divide the target by it and check for a remainder.|12 can be 2 × 6 or 3 × 4.\nB1|Ordering|Sort by place value.|Start with the largest place.|Compare the first digits that differ.|108 comes before 180.\nB2|Matching|Match each count to its product.|Count equal groups.|Check by division.|3 groups of 4 make 12.\nB2|Solution steps|Some calculations depend on earlier results.|Work inside brackets first.|Multiply before the final subtraction.|(2 + 3) × 2 − 1 gives 9.\nC4|Missing information|Identify what the question asks.|List what you already know.|Which amount is still unknown?|For total cost you need price and quantity.')
bank={}
for grade in (4,5):
    bank[grade]={}
    for row in notes.splitlines():
        code,k,*tips=row.split('|')
        if grade==4 and k=='Percentages':continue
        if grade==5 and k=='Area':tips[2]='For triangles, multiply base by perpendicular height and halve it.'
        if grade==5 and k=='Decimals':tips[0]+=' One hundred hundredths also make a whole.'
        levels=[]
        for l in range(1,4):
            unique={}
            for i in range(80):
                item=make(grade,k,l)
                unique[item['p']]=item
                if len(unique)>=18:break
            levels.append(list(unique.values()))
        bank[grade][k]=[code,tips,levels]
# A shared set of stretch problems, independent of the learner's grade.
def challenges(i):
    def problem(prompt,answer,steps,tip,hint,example,unit=''):
        return dict(p=prompt,a=answer,s=steps,t='num',o=[],u=unit,m={},v='',
                    guide=[tip,hint,steps.split('. ')[0]+'.',example])
    a,b,c=24+i%13,12+i%7,5+i%4
    price=125+25*(i%6)
    total=price*c+375
    width=6+i%8
    height=2*(5+i%7)
    denominator=[4,5,8,10][i%4]
    part=1+i%(denominator-1)
    books=denominator*a
    return {
        'Rates':problem(f'{c} tickets cost ${c*b}. How much would {c+4} tickets cost at the same rate?',b*(c+4),
          f'Divide ${c*b} by {c} to get the cost of one ticket. Multiply ${b} by {c+4}.',
          'Find a unit price first.','Use the same price for every ticket.','If 3 tickets cost $18, 5 cost 5 × $6 = $30.','CAD'),
        'Fractions':problem(f'A shelf held {books} books. Students borrowed {part}/{denominator} of them. How many remain?',(denominator-part)*a,
          f'Split {books} into {denominator} equal groups. Each has {a} books. There are {denominator-part} groups left, so multiply {denominator-part} by {a}.',
          'A fraction of a set describes equal groups.','Find the fraction left by subtracting the borrowed parts from the total parts.','After using 1/4 of 20, you have 3 groups of 5 left.'),
        'Area':problem(f'A triangle has area {width*height//2} cm² and base {width} cm. Find its perpendicular height.',height,
          f'Double the area to get the matching parallelogram. Divide {width*height} by the base, {width}.',
          'Triangle area = base × height ÷ 2.','Undo the division by 2 before undoing the multiplication.','For area 24 cm² and base 8 cm, height = 48 ÷ 8 = 6 cm.','cm'),
        'Budgeting':problem(f'You buy {c} pens at ${price/100:.2f} each and a $3.75 notebook. How much change do you get from $30? Prices include tax.',(3000-total)/100,
          f'Work in cents and multiply {price} by {c}. Add 375 to get {total} cents spent. Subtract from 3000 and divide by 100 for dollars.',
          'Use cents to keep track of decimals.','Find the full bill before calculating change.','Two $1.25 pens cost $2.50. From $5 you get $2.50 back.','CAD'),
        'Data':problem(f'The mean of four scores is {a}. Three scores are {a-5}, {a+3} and {a-2}. Find the fourth score.',a+4,
          f'Multiply the mean by 4 to get the total. Subtract the three known scores from {4*a}.',
          'The mean is the total divided by the count.','Recover the total before finding the missing score.','If two scores average 7, their sum is 14. If one is 5, the other is 9.')
    }

if __name__=='__main__':
    page=(root/'template.html').read_text().replace('@@stretch',json.dumps([challenges(i) for i in range(84)],ensure_ascii=False))
    import base64
    page=page.replace('@@painting',base64.b64encode((root/'flower-duck.png').read_bytes()).decode())
    filters=''.join(f'<filter id="tint{i}" color-interpolation-filters="sRGB"><feColorMatrix type="hueRotate" values="{angle}"/></filter>' for i,angle in enumerate([0,133,65,-46,-158,-180]))
    page=page.replace('@@filters',filters)
    for name in ['style.css','app.js','coast.svg','wardrobe.js']:
        page=page.replace('@@'+name,(root/name).read_text())
    (root/'MathCove.html').write_text(page.replace('@@data',json.dumps(bank,ensure_ascii=False,separators=(',',':'))))

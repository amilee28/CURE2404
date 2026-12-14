from fontTools import subset
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont
import glob
f=TTFont('../serif.ttf')
s=subset.Subsetter()
s.populate(text=''.join(open(p).read() for p in glob.glob('*.js')+['index.html','game.css'])+'萬物皆紙紮香港平安居陳宅福壽紮撲寫裝金玉滿堂')
s.subset(f)
instantiateVariableFont(f,{'wght':900}).save('font.ttf')

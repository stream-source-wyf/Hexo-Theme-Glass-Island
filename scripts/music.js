const fs=require('fs'), path=require('path')
hexo.extend.helper.register('tracks',()=>fs.readdirSync(path.join(hexo.theme_dir,'source','Music')).filter(x=>/\.(mp3|wav|m4a|ogg)$/i.test(x)).sort())

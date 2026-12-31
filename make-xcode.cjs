'use strict';
const fs=require('node:fs');
const dir='mobile/ios',proj=dir+'/Mooted.xcodeproj';
const objects={};
let i=0;
const id=()=> (++i).toString(16).toUpperCase().padStart(24,'0');
const quote=JSON.stringify;
const object=(isa,data)=>{let key=id();objects[key]={isa,...data};return key;};
const raw=(isa,data)=>object(isa,data);
const group='"<group>"';
const source=[],resources=[],frameworks=[],children=[];
for(const [file,type,build] of [
  ['Mooted.m','sourcecode.c.objc',source],['Info-Xcode.plist','text.plist.xml'],['Icon60@2x.png','image.png',resources],['Icon60@3x.png','image.png',resources],
  ['../assets/chat.js','text.javascript',resources],['../assets/playlist.html','text.html',resources],['../assets/LICENSE.txt','text',resources],
  ...['UIKit','Foundation','WebKit','CoreFoundation'].map(n=>['System/Library/Frameworks/'+n+'.framework','wrapper.framework',frameworks])
]){
 const ref=object('PBXFileReference',{lastKnownFileType:type,path:quote(file),sourceTree:build===frameworks?'SDKROOT':group});
 children.push(ref);
 if(build)build.push(object('PBXBuildFile',{fileRef:ref}));
}
const product=object('PBXFileReference',{explicitFileType:'wrapper.application',path:'Mooted.app',sourceTree:'BUILT_PRODUCTS_DIR'});
const products=object('PBXGroup',{name:'Products',children:[product],sourceTree:group});
children.push(products);
const tree=object('PBXGroup',{children,sourceTree:group});
const phases=['Sources','Frameworks','Resources'].map((name,i)=>object('PBX'+name+'BuildPhase',{buildActionMask:2147483647,files:[source,frameworks,resources][i],runOnlyForDeploymentPostprocessing:0}));
const configs=(config)=>object('XCConfigurationList',{buildConfigurations:['Debug','Release'].map(name=>object('XCBuildConfiguration',{buildSettings:config,name})),defaultConfigurationIsVisible:0,defaultConfigurationName:'Release'});
const target=object('PBXNativeTarget',{buildConfigurationList:configs({PRODUCT_NAME:'Mooted',PRODUCT_BUNDLE_IDENTIFIER:'app.bettermo.ocean',CODE_SIGN_STYLE:'Automatic',INFOPLIST_FILE:'"Info-Xcode.plist"',TARGETED_DEVICE_FAMILY:'1',GENERATE_INFOPLIST_FILE:'NO',MARKETING_VERSION:'1.2.0',CURRENT_PROJECT_VERSION:'120',CLANG_ENABLE_OBJC_ARC:'NO'}),buildPhases:phases,buildRules:[],dependencies:[],name:'Mooted',productName:'Mooted',productReference:product,productType:'"com.apple.product-type.application"'});
const project=object('PBXProject',{buildConfigurationList:configs({CLANG_ENABLE_MODULES:'YES',CLANG_ENABLE_OBJC_ARC:'NO',IPHONEOS_DEPLOYMENT_TARGET:'16.4',SDKROOT:'iphoneos'}),compatibilityVersion:'"Xcode 14.0"',developmentRegion:'en',hasScannedForEncodings:0,knownRegions:['en','Base'],mainGroup:tree,productRefGroup:products,projectDirPath:'""',projectRoot:'""',targets:[target]});
const serialize=o=>Array.isArray(o)?'('+o.map(serialize).join(', ')+')':typeof o!=='object'?String(o):'{\n'+Object.entries(o).map(([key,v])=>key+' = '+serialize(v)+';').join('\n')+'\n}';
fs.mkdirSync(proj,{recursive:true});
fs.writeFileSync(proj+'/project.pbxproj','// !$*UTF8*$!\n'+serialize({archiveVersion:1,classes:{},objectVersion:56,objects,rootObject:project})+'\n');
fs.writeFileSync(dir+'/Info-Xcode.plist',fs.readFileSync(dir+'/Info.plist','utf8').replace('app.bettermo.ocean','$(PRODUCT_BUNDLE_IDENTIFIER)'));

var n,t$1,i$1,f$2,u$1,o$2,e$1,l$1,c$1,a$2,h$1=Symbol.for("pv"),p$1={},y$1=[],v$1=/^m(i|n|o|s|text|space)$/,w=Array.isArray,d=y$1.slice,_$1=Object.assign;function g$1(n){n&&n.parentNode&&n.remove();}function m$1(r,i,f,u,o){var e={type:r,props:i,key:f,ref:u,__k:null,__:null,__b:0,__e:null,__c:null,constructor:h$1,__v:o||++t$1,__i:-1,__u:0};return !o&&n.vnode&&n.vnode(e),e}function $(n){return n.children}function x$1(n,t){this.props=n,this.context=t,this.__g=0;}function S(n,t){if(null!=t){for(var r;t<n.__k.length;t++)if((r=n.__k[t])&&r.__e)return r.__e;if("function"!=typeof n.type||n.props.__P)return null}return n.__&&S(n.__,n.__i+1)}function C$1(t){(8&t.__g||(t.__g|=8,i$1.push(t),u$1++))&&f$2==n.debounceRendering||((f$2=n.debounceRendering)||queueMicrotask)(j$1);}function j$1(){try{for(var t,r,e,l,c,a,s,p=1;i$1.length;)if(n.__k&&n.__k(),i$1.length>p&&i$1.sort(o$2),t=i$1.shift(),p=i$1.length,t&&8&t.__g&&(c=t.__P)&&(l=(r=t.__v).__e,a=[],s=[],(e=_$1({constructor:h$1},r)).__v=r.__v+1,n.vnode&&n.vnode(e),N(c,e,r,t.__n,c.namespaceURI,32&r.__u?[l]:null,a,l||S(r),32&r.__u,s),e.__v=r.__v,e.__.__k[e.__i]=e,B$1(a,e,s),r.__=r.__e=null,e.__e!=l))for(;(e=e.__)&&e.__c&&!e.props.__P;)e.__e=null,e.__k.some(function(n){return n&&(e.__e=n.__e)});}finally{(u$1=i$1.length)&&(f$2||queueMicrotask)(j$1);}}function L(n,t,r,i,f,u,o,e,l,c,a){var s,h,v,d,_,g,k,b=i.__k||y$1;for(w(t)||(t=[t]),l=H(r,t,b,l,g=t.length),s=0;s<g;s++)null!=(v=r.__k[s])&&(h=~v.__i&&b[v.__i]||p$1,v.__i=s,k=N(n,v,h,f,u,o,e,l,c,a),d=v.__e,(h.ref!=v.ref||8&h.__u)&&(h.ref&&E(h.ref,null,v,h),v.ref&&a.push(v.ref,v.__c||d,v)),_=_||d,!(4&v.__u)||v.__v&&l&&l==h.__e&&"function"==typeof v.type?"function"==typeof v.type&&void 0!==k?l=k:d&&(l=d.nextSibling):l=I(v,l,n,!h.__v),h.__&&(h.__=h.__e=null),v.__u&=-21);return r.__e=_,l}function H(n,t,r,i,f){var u,o,e,l,c,a,s,p,y,v=r.length,d=v,_=0,g=0,k=n.__k=Array(f);for(u=0;u<f;u++)null!=(o=t[u])&&"boolean"!=typeof o&&"function"!=typeof o?("object"!=typeof o||o.constructor===String?o=k[u]=m$1(null,o):w(o)?o=k[u]=m$1($,{children:o}):o.constructor===h$1&&o.__b?o=k[u]=m$1(o.type,o.props,o.key,o.ref,o.__v):k[u]=o,l=u+_,o.__=n,o.__b=n.__b+1,e=null,~(c=o.__i=A$1(o,r,l,d))&&(d--,(e=r[c])&&(e.__u|=2)),e&&e.__v?(o.__u|=16,c==l-1?_--:c==l+1?_++:c!=l&&(c>l?_--:_++,g=1)):(~c||(f>v?_--:f<v&&_++),"function"!=typeof o.type&&(o.__u|=4))):k[u]=null;if(g){for(a=[],s=[],u=0;u<f;u++)if((o=k[u])&&16&o.__u){for(_=0,p=a.length;_<p;)a[y=_+p>>1]<o.__i?_=y+1:p=y;a[_]=o.__i,s[u]=_+1;}for(_=a.length;u--;)s[u]&&(s[u]==_?_--:k[u].__u|=4);}if(d)for(u=0;u<v;u++)!(e=r[u])||2&e.__u||(e.__e==i&&(i=S(e)),F(e,e));return i}function I(n,t,r,i){var f,u,o,e,l;if("function"==typeof n.type){if(n.props.__P)return t;if(f=n.__k)for(u=0;u<f.length;u++)(o=f[u])&&(o.__=n,t=I(o,t,r,false));return t}for(t&&!t.parentNode&&(t=S(n))&&!t.parentNode&&(t=null),e=n.__e,l=t;l&&8==l.nodeType;)l=l.nextSibling;for(e!=l&&(!i&&r.moveBefore&&e.parentNode?r.moveBefore(e,t):r.insertBefore(e,t||null)),t=e;(t=t&&t.nextSibling)&&8==t.nodeType&&!t.data.startsWith("$s"););return t}function A$1(n,t,r,i){var f,u=n.key,o=n.type,e=t[r],l=e&&!(2&e.__u);if(null===e&&null==u||l&&u==e.key&&o==e.type)return r;if(i>(l?1:0)){for(f=r-1;f>=0;f--)if((e=t[f])&&!(2&e.__u)&&u==e.key&&o==e.type)return f;for(f=r+1;f<t.length;f++)if((e=t[f])&&!(2&e.__u)&&u==e.key&&o==e.type)return f}return  -1}function O$1(n,t,r){null==r&&(r=""),"-"==t[0]?n.setProperty(t,r):n[t]=r;}function P$1(n,t,r,i,f){var u,o;if("style"==t)if("string"==typeof r)n.style.cssText=r;else {if("string"==typeof i&&(n.style.cssText=i=""),i)for(t in i)r&&t in r||O$1(n.style,t);if(r)for(t in r)i&&r[t]===i[t]||O$1(n.style,t,r[t]);}else if("o"==t[0]&&"n"==t[1])"function"!=typeof r&&(r=null),(n.__e||(n.__e={}))[t]=r,r&&"function"==typeof i||(o=a$2[t]||(a$2[t]=T(t)),(n.__a||(n.__a={}))[t]=c$1,u=t!=(t=t.replace(l$1,"$1")),(t=t.slice(2))[0]<"a"&&(t=t.toLowerCase()),r?n.addEventListener(t,o,u):n.removeEventListener(t,o,u));else {if("http://www.w3.org/2000/svg"==f)t=t.replace(/xlink(H|:h)/,"h").replace(/sName$/,"s");else if("width"!=t&&"height"!=t&&"href"!=t&&"list"!=t&&"form"!=t&&"tabIndex"!=t&&"download"!=t&&"rowSpan"!=t&&"colSpan"!=t&&"role"!=t&&"popover"!=t&&t in n)try{return void(n[t]=null==r?"":r)}catch(n){}if("function"==typeof r)return;null==r||false===r&&"-"!=t[4]?n.removeAttribute(t):n.setAttribute(t,"popover"==t&&1==r?"":r);}}function T(t){return function(r){var i=this.__e;if(i){if(i=i[t],null==r[e$1])r[e$1]=c$1++;else if(r[e$1]<this.__a[t])return;return i(n.event?n.event(r):r)}}}function N(t,r,i,f,u,o,e,l,c,a){var s,p,v,w,d,k,b,m,M,C,j,H,I,q,A,O,P,T,N=r.type;if(r.constructor!==h$1)return null;128&i.__u&&(c=32&i.__u,s=i.__c.__z)&&(r.__u|=c,p=o=[],8==s.nodeType?l=V(s,o):o.push(s),l=o[0]||l),(s=n.__b)&&s(r);n:if("function"==typeof N){v=e.length;try{if(m=r.props,M=(s=N.prototype)&&s.render,C=(s=N.contextType)&&f[s.__c],j=s?C?C.props.value:s.__:f,(w=i.__c)?(r.__c=w,2&w.__g&&(w.__g|=1)):(M?r.__c=w=new N(m,j):(r.__c=w=new x$1(m,j),w.constructor=N,w.render=G),C&&C.sub(w),w.state||(w.state={}),w.__n=f,w.__g|=8,w.__h=[],w.__k=[]),M&&(w.__s||(w.__s=w.state),N.getDerivedStateFromProps&&(w.__s==w.state&&(w.__s=_$1({},w.__s)),_$1(w.__s,N.getDerivedStateFromProps(m,w.__s)))),d=w.props,k=w.state,w.__v=r,i.__c){if(m!==d&&M&&!N.getDerivedStateFromProps&&w.componentWillReceiveProps&&w.componentWillReceiveProps(m,j),r.__v==i.__v&&!(8&w.__g)||!(4&w.__g)&&w.shouldComponentUpdate&&!1===w.shouldComponentUpdate(m,w.__s,j)){r.__v!=i.__v&&(w.props=m,w.state=w.__s,w.__g&=-9),r.__e=i.__e,r.__k=i.__k,r.__k.some(function(n){n&&(n.__=r);}),y$1.push.apply(w.__h,w.__k),w.__k=[],w.__h.length&&e.push(w),l=S(i);break n}w.componentWillUpdate&&w.componentWillUpdate(m,w.__s,j),M&&w.componentDidUpdate&&w.__h.push(function(){w.componentDidUpdate(d,k,b);});}else M&&!N.getDerivedStateFromProps&&w.componentWillMount&&w.componentWillMount(),M&&w.componentDidMount&&w.__h.push(w.componentDidMount);w.context=j,w.props=m,w.__P=t,w.__g&=-5,H=n.__r,I=M?1:25;do{w.__g&=-9,H&&H(r),s=w.render(w.props,w.state=w.__s,w.context);}while(8&w.__g&&--I);M&&(y$1.push.apply(w.__h,w.__k),w.__k=[]),w.state=w.__s,w.getChildContext&&(f=_$1({},f,w.getChildContext())),M&&i.__c&&w.getSnapshotBeforeUpdate&&(b=w.getSnapshotBeforeUpdate(d,k)),q=s&&s.type===$&&null==s.key?s.props.children:s,m.__P&&(s=l,u=(t=m.__P).namespaceURI,c=o=null,i.props&&i.props.__P!=t&&(i.__k.some(function(n){n&&F(n,n);}),i.__k=null),l=i.__k&&S(i,0)),l=L(t,q,r,i,f,u,o,e,l,c,a),m.__P&&(r.__e=null,l=s),r.__u&=-161,p&&p.some(g$1),w.__h.length&&e.push(w),1&w.__g&&(w.__g&=-4);}catch(t){if(e.length=v,r.__v=null,c||o)if(t&&t.then){if(r.__u|=128|c,o){for(~(P=o.indexOf(l||void 0))||(P=o.length);(T=o[P-1])&&8==T.nodeType;)P--;for(;P<o.length;P++)if(T=o[P])if(o[P]=null,A){if(T==O)break}else {if(8!=T.nodeType)break;T.data.startsWith("$s")&&(O=V(A=T));}}if(!A){for(;l&&8==l.nodeType&&l.nextSibling;)l=l.nextSibling;A=l;}(s=V(A=r.__c.__z||(r.__c.__z=A)))?(r.__e=A,l=s):r.__e=l,l=l&&l.nextSibling;}else o&&o.some(g$1);else r.__e=i.__e;r.__k||(r.__k=i.__k||[]),r.__k.some(function(n){n&&(n.__=r);}),t&&t.then||z$1(r),(s=i.__c)&&s.__v!=r&&((r.__c=s).__v=r),n.__e(t,r,i);}}else l=r.__e=D$1(i.__e,r,i,f,u,o,e,c,a,t);return (s=n.diffed)&&s(r),l}function V(n,t){if(n&&8==n.nodeType&&n.data.startsWith("$s"))for(var r=1;n=n.nextSibling;){if(8==n.nodeType)if(n.data.startsWith("$s"))r++;else if(n.data.startsWith("/$s")&&!--r)return n;t&&t.push(n);}}function z$1(n){n&&(n.__c&&(n.__c.__g|=4),n.__k&&n.__k.some(z$1));}function B$1(t,r,i){for(var f=0;f<i.length;)E(i[f++],i[f++],i[f++]);n.__c&&n.__c(r,t),t.some(function(r){try{t=r.__h,r.__h=[],t.some(function(n){n.call(r);});}catch(t){n.__e(t,r.__v);}});}function D$1(t,r,i,f,u,o,e,l,c,a){var s,h,y,w,_,k,b,m,M=i.props||p$1,$=r.props,x=r.type;if("svg"==x?u="http://www.w3.org/2000/svg":"math"==x?u="http://www.w3.org/1998/Math/MathML":u||(u="http://www.w3.org/1999/xhtml"),o)for(s=0;s<o.length;s++)if((_=o[s])&&(x?_.localName==x:3==_.nodeType)){t=_,o[s]=null;break}if(!t){if(m=a.ownerDocument||document,!x)return m.createTextNode($);t=m.createElementNS(u,x,$.is?$:a),l&&(n.__m&&n.__m(r,o),l=false),o=null;}if(x){if(a="template"==x&&t.content||t,o="textarea"==x&&null!=$.defaultValue?null:o&&d.call(a.childNodes),!l&&o)for(M={},s=0;s<t.attributes.length;s++)M[(_=t.attributes[s]).name]=_.value;for(s in M)_=M[s],"dangerouslySetInnerHTML"==s?y=_:"children"==s||s in $||"value"==s&&"defaultValue"in $||"checked"==s&&"defaultChecked"in $||P$1(t,s,null,_,u);for(s in $)_=$[s],"children"==s?w=_:"dangerouslySetInnerHTML"==s?h=_:"value"==s?k=_:"checked"==s?b=_:l&&"function"!=typeof _||M[s]===_||P$1(t,s,_,M[s],u);h?(l||y&&(h.__html==y.__html||h.__html==t.innerHTML)||(t.innerHTML=h.__html),r.__k=[]):(y&&(t.textContent=""),("foreignObject"==x||"http://www.w3.org/1998/Math/MathML"==u&&v$1.test(x))&&(u="http://www.w3.org/1999/xhtml"),L(a,w,r,i,f,u,o,e,o?o[0]:i.__k&&S(i,0),l,c),o&&o.some(g$1)),l&&"textarea"!=x||(s="value","progress"==x&&null==k?t.removeAttribute(s):null==k||k===t[s]&&("progress"!=x||k)||P$1(t,s,k,M[s],u),s="checked",null!=b&&b!=t[s]&&P$1(t,s,b,M[s],u));}else M===$||l&&t.data==$||(t.data=$);return t}function E(t,r,i,f){try{"function"==typeof t?r?r.__x=t(r)||1:f&&(f=f.__c||f.__e)&&(r=f.__x)&&(f.__x=null,"function"==typeof r?r():t(null)):t.current=r;}catch(t){n.__e(t,i);}}function F(t,r,i){var f,u,o,e;if(n.unmount&&n.unmount(t),!(f=t.ref)||f.current&&f.current!=t.__e||E(f,null,r,t),f=t.__c){if(f.componentWillUnmount)try{f.componentWillUnmount();}catch(t){n.__e(t,r);}f.__P=f.__n=null;}if(f=t.__k)for(e=0;e<f.length;e++)f[e]&&F(f[e],r,"function"!=typeof t.type||i&&!t.props.__P);i||((f=t.__c)&&(f=f.__z)&&(u=V(f,o=[]))&&(f==t.__e&&o.some(g$1),g$1(u),g$1(f)),g$1(t.__e)),t.__e=t.__c=t.__=null;}function G(n,t,r){return this.constructor(n,r)}function J(t,r){var i,f,u,o;n.__&&n.__(t,r),9==r.nodeType&&(r=r.documentElement),f=(i=t&&32&t.__u)?null:r.__k,r.__k=m$1($,{children:[t]}),u=[],o=[],N(r,r.__k,f||p$1,p$1,r.namespaceURI,f?null:r.firstChild?d.call(r.childNodes):null,u,f?f.__e:r.firstChild,i,o),B$1(u,r.__k,o),r.__k.props.children=null;}n={__e:function(n,t,r,i){for(var f,o,e;t=t.__;)if((f=t.__c)&&(t=f.__v)&&!(1&f.__g)){f.__g|=4;try{if((e=(o=f.constructor)&&o.getDerivedStateFromError)&&f.setState(o.getDerivedStateFromError(n)),f.componentDidCatch&&(f.componentDidCatch(n,i||{}),e=1),e&&8&f.__g)return void(f.__g|=2)}catch(t){n=t;}}throw u$1=0,n}},t$1=0,x$1.prototype.setState=function(n,t){var r=this.__s;r&&r!=this.state||(r=this.__s=_$1({},this.state)),"function"==typeof n&&(n=n(_$1({},r),this.props)),n&&(_$1(r,n),this.__v&&(t&&this.__k.push(t),C$1(this)));},x$1.prototype.forceUpdate=function(n){this.__v&&(this.__g|=4,n&&this.__h.push(n),C$1(this));},x$1.prototype.render=$,i$1=[],u$1=0,o$2=function(n,t){return n.__v.__b-t.__v.__b},e$1=Symbol(),l$1=/(PointerCapture)$|Capture$/i,c$1=0,a$2={};

var f$1=Symbol.for("pv"),o$1=0;function a$1(t,e,n$1,u,a,i){e||(e={});var c,l,p=e;if("ref"in p&&"function"!=typeof t)for(l in p={},e)"ref"==l?c=e[l]:p[l]=e[l];var s={type:t,props:p,key:n$1,ref:c,__k:null,__:null,__b:0,__e:null,__c:null,constructor:f$1,__v:--o$1,__i:-1,__u:0};return n.vnode&&n.vnode(s),s}

var t,r,u,o=Object.is,i=0,f=[],c=[],e=n,a=e.__r,v=e.diffed,l=e.__c,h=e.unmount;function m(n){var u=t++;e.__h&&e.__h(r,u,i||n),i=0;var o=r.__H||(r.__H={__:[],__h:[]});return o.__[u]||(o.__[u]={})}function s(n){return i=1,p(D,n)}function p(n,t,u){var i,f=m(2);return f.t=n,f.__c||(f.__=[D(void 0,t),function(n){var t=(f.__N||f.__)[0],r=f.t(t,n);o(t,r)||(f.__N=[r,f.__[1]],f.__c.setState({}));}],f.__c=r,r.__f||(r.__f=true,r.shouldComponentUpdate=(i=r.shouldComponentUpdate,function(n,t,r){var u=this.__H;if(!u)return  true;var f=false,c=this.props!=n;if(u.__.some(function(n){n.__N&&(f=true,o(n.__[0],n.__N[0])||(c=true));}),i){var e=i.call(this,n,t,r);return f?e||c:e}return !f||c}))),f.__}function y(n,t){var u=m(3);!e.__s&&C(u.__H,t)&&(u.__P=true,u.__=n,u.u=t,r.__H.__h.push(u));}function _(n){return i=5,A(function(){return {current:n}},[])}function A(n,t){var r=m(7);return C(r.__H,t)&&(r.__=n(),r.__H=t),r.__}function j(){for(var n=m(11),t=r.__v;!n.__;){var u=t.__c||t,o=u.__m||!t.__&&(u.__m=["P0",0]);o&&(n.__=o[0]+"-"+o[1]++),t=t.__;}return n.__}function x(n){for(var t,r=[],u=function(){try{z(t);}catch(u){n?e.__e(u,{__:(t=t.__P)&&t.__v}):(t.__c=function(){throw u},r.push(t));}};t=c.shift();)u();c=r;}function O(){var n;do{for(x(1);n=f.shift();){var t=n.__H;if(n.__P&&t)try{t.__h.some(z),t.__h.some(B),t.__h=[];}catch(r){t.__h=[],e.__e(r,n.__v);}}}while(c.length)}e.__k=x,e.__r=function(n){a&&a(n);var u=n.__c,o=u.__H;o&&(r==u?u.__h=[]:(o.__h.some(z),o.__h.some(B)),o.__h=[],o.__.some(function(n){n.__N&&(n.__=n.__N),n.u=n.__N=void 0;})),r=u,t=0;},e.diffed=function(n){v&&v(n);var t=n.__c;t&&t.__H&&(t.__H.__h.length&&k(f.push(t)),t.__H.__.some(function(n){n.u&&(n.__H=n.u);})),r=null;},e.__c=function(n,t){t.some(function(n){try{n.__h.some(z),n.__h=n.__h.filter(function(n){return !n.__||B(n)});}catch(t){n.__h=[function(){throw t}];}}),l&&l(n,t);},e.unmount=function(n){h&&h(n);var t,r,u=n.__c;u&&u.__H&&(u.__H.__.some(function(u){try{if(u.__P&&u.__c){if(void 0===r){for(r=n.__;r&&(!r.__c||!r.__c.__P);)r=r.__;r=r&&r.__c;}u.__P=r,k(c.push(u));}else z(u);}catch(n){t=n;}}),u.__H=void 0,t&&e.__e(t,u.__v));};var P="function"==typeof requestAnimationFrame;function g(n){var t=function(){clearTimeout(r),P&&cancelAnimationFrame(u),setTimeout(n);},r=setTimeout(t,35),u=P&&requestAnimationFrame(t);}function k(n){1!=n&&u==e.requestAnimationFrame||((u=e.requestAnimationFrame)||g)(O);}function z(n){var t=n.__c;"function"==typeof t&&(n.__c=void 0,t());}function B(n){n.__c=n.__();}function C(n,t){return !n||n.length!=t.length||t.some(function(t,r){return !o(t,n[r])})}function D(n,t){return "function"==typeof t?t(n):t}

function isRequestError(e) {
    return e.ctx && e.event;
}
async function doRequest(endpoint, method = 'GET', body = null, mods = () => { }) {
    const text = await doRawRequest(endpoint, method, body, mods);
    return new Promise((resolve) => {
        const data = JSON.parse(text);
        resolve(data);
    });
}
function doRawRequest(endpoint, method = 'GET', body = null, mods = () => { }) {
    const request = new XMLHttpRequest();
    request.open(method, `/${endpoint}`, true);
    mods(request);
    return new Promise((resolve, reject) => {
        request.addEventListener('load', function (e) {
            if (this.status >= 200 && this.status < 400) {
                resolve(this.responseText);
            }
            else {
                reject({ ctx: this, event: e });
            }
        });
        request.withCredentials = true;
        request.addEventListener('error', function (e) {
            reject({ ctx: this, event: e });
        });
        if (body) {
            request.send(body);
        }
        else {
            request.send();
        }
    });
}

class AuthedApi {
    async isAuthed() {
        try {
            await doRequest('api/authed', 'GET', null);
            return true;
        }
        catch (_a) {
            return false;
        }
    }
}

class EnvApi {
    getEnv() {
        return doRequest('env', 'GET', null);
    }
}

class ShieldsApi {
    getShields() {
        return doRequest('api/shields', 'GET', null);
    }
    saveShield(n) {
        if (n.ShieldID) {
            return doRequest(`api/shield/${n.ShieldID}`, 'PUT', JSON.stringify(n));
        }
        else {
            return doRequest('api/shields', 'POST', JSON.stringify(n));
        }
    }
    deleteShield(n) {
        return doRawRequest(`api/shield/${n.ShieldID}`, 'DELETE', JSON.stringify(n));
    }
}

class UserAPITokensApi {
    getTokens() {
        return doRequest('api/user/tokens', 'GET', null);
    }
    createToken(description) {
        return doRequest('api/user/tokens', 'POST', JSON.stringify({ Description: description }));
    }
    deleteToken(token) {
        return doRawRequest(`api/user/tokens/${token.APITokenID}`, 'DELETE', null);
    }
}

const apiExamples = [
    ["GitHub Action", gitHubActionExample],
    ["Curl", curlExample],
    ["JS", jsExample],
    ["PHP", phpExample],
];
function ApiExamples({ env, title = "Shielded.dev", text = "Rocks", color = "0011aa", token = "<secret>" }) {
    const [selectedExample, setSelectedExample] = s(apiExamples[0]);
    const example = selectedExample[1](env, title, text, color, token);
    return a$1("div", { class: "api-example--controller", children: [a$1("ul", { "aria-label": "API example format", children: apiExamples.map((item) => a$1("li", { children: a$1("button", { type: "button", "aria-pressed": item[0] === selectedExample[0], onClick: () => setSelectedExample(item), children: item[0] }) }, item[0])) }), a$1("pre", { children: a$1("code", { children: example }) })] });
}
function mountApiExamples(elm, env) {
    J(a$1(ApiExamples, { env: env }), elm);
}
function curlExample(env, title, text, color, token) {
    return `curl -X "POST" "https://${env.ApiHost}" \\
	-H 'Authorization: token ${addslashesSingleQuotes(token)}' \\
	-H 'Content-Type: application/x-www-form-urlencoded; charset=utf-8' \\
	--data-urlencode 'title=${addslashesSingleQuotes(title)}' \\
	--data-urlencode 'text=${addslashesSingleQuotes(text)}' \\
	--data-urlencode 'color=${addslashesSingleQuotes(color)}'`;
}
function addslashesSingleQuotes(value) {
    return `${value}`.replace(/\\/g, "\\$&").replace(/'/g, "\\'");
}
function phpExample(env, title, text, color, token) {
    return `<?php

$ch = curl_init();

curl_setopt_array($ch, [
	CURLOPT_URL            => 'https://${env.ApiHost}',
	CURLOPT_POST           => true,
	CURLOPT_RETURNTRANSFER => true,
	CURLOPT_POSTFIELDS     => [
		'title' => ${JSON.stringify(title)},
		'text'  => ${JSON.stringify(text)},
		'color' => ${JSON.stringify(color)},
	],
	CURLOPT_HTTPHEADER     => [
		${JSON.stringify("Authorization: token " + token)},
	],
]);

curl_exec($ch);
if( curl_getinfo($ch, CURLINFO_HTTP_CODE) === 200 ) {
	//ok
}`;
}
function jsExample(env, title, text, color, token) {
    return `const params = new URLSearchParams();

params.append('title', ${JSON.stringify(title)});
params.append('text', ${JSON.stringify(text)});
params.append('color', ${JSON.stringify(color)});

fetch('https://${env.ApiHost}', {
	method: 'POST',
	headers: {
		'Content-Type': 'application/x-www-form-urlencoded',
		'Authorization': ${JSON.stringify("token " + token)},
	},
	body: params
})
.then((result) => {
	console.log('Success:', result);
})
.catch((error) => {
	console.error('Error:', error);
});`;
}
function gitHubActionExample(_, title, text, color, token) {
    return `name: Update Shield
on:
  push:
    branches:
      - master

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2

      - name: Update Shielded.dev Badge
        uses: shieldeddotdev/shielded-action@v1
        with:
          # The token should be stored as a repository secret
          shielded-token: ${JSON.stringify(token)}
          title: ${JSON.stringify(title)}
          text: ${JSON.stringify(text)}
          color: ${JSON.stringify(color)}`;
}

function CopyableInput({ label, value, id: suppliedID }) {
    const generatedID = j();
    const id = suppliedID || generatedID;
    const [copied, setCopied] = s(false);
    y(() => setCopied(false), [value]);
    const copy = async () => {
        try {
            await navigator.clipboard.writeText(value);
            setCopied(true);
        }
        catch (error) {
            console.error(error);
        }
    };
    return a$1($, { children: [a$1("label", { for: id, children: label }), a$1("div", { class: "markdown-input--controller", children: [a$1("input", { id: id, value: value, readOnly: true, onClick: (event) => event.currentTarget.select() }), a$1("button", { type: "button", onClick: copy, children: copied ? "Copied!" : "Copy" })] })] });
}

function Input({ label, ...attributes }) {
    const generatedID = j();
    const id = attributes.id || generatedID;
    return a$1("div", { class: "input-container", children: [a$1("label", { for: id, children: label }), a$1("input", { ...attributes, id: id })] });
}

const shieldKeyPattern = /^[a-z0-9-]{3,64}$/;
async function Dashboard(elm) {
    if (elm === null) {
        return;
    }
    const authApi = new AuthedApi();
    if (!await authApi.isAuthed()) {
        window.location.href = "/";
        return;
    }
    const env = await (new EnvApi()).getEnv();
    J(a$1(DashboardApp, { env: env }), elm);
}
function DashboardApp({ env }) {
    const [page, setPage] = s(currentPage());
    y(() => {
        const updatePage = () => setPage(currentPage());
        window.addEventListener("hashchange", updatePage);
        return () => window.removeEventListener("hashchange", updatePage);
    }, []);
    return a$1($, { children: [a$1(DashboardNavigation, { page: page }), page === "user" ? a$1($, { children: [a$1("h3", { children: "User tokens" }), a$1("div", { class: "dashboard--controller", children: a$1(APITokens, {}) })] }) : a$1($, { children: [a$1("h3", { children: "Dashboard" }), a$1("div", { class: "dashboard--controller", children: a$1(Shields, { env: env }) })] })] });
}
function DashboardNavigation({ page }) {
    return a$1("nav", { class: "dashboard-navigation", "aria-label": "Dashboard navigation", children: [a$1("a", { href: "#/dashboard", "aria-current": page === "dashboard" ? "page" : undefined, children: "Shields" }), a$1("a", { href: "#/user", "aria-current": page === "user" ? "page" : undefined, children: "User tokens" })] });
}
function Shields({ env }) {
    const api = _(new ShieldsApi()).current;
    const [shields, setShields] = s(null);
    const [error, setError] = s("");
    y(() => {
        void api.getShields()
            .then(setShields)
            .catch((requestError) => setError(errorMessage(requestError)));
    }, [api]);
    const createShield = async () => {
        setError("");
        try {
            const shield = await api.saveShield({
                Name: "New Shield",
                Title: "New",
                Color: "00AA55",
                Text: "Shield",
            });
            setShields((current) => [...(current || []), shield]);
            setTimeout(() => window.scrollTo({ top: document.body.scrollHeight, behavior: "smooth" }), 100);
        }
        catch (requestError) {
            setError(errorMessage(requestError));
        }
    };
    const saveShield = async (shield) => {
        setError("");
        try {
            const savedShield = await api.saveShield(shield);
            setShields((current) => (current || []).map((item) => item.ShieldID === savedShield.ShieldID ? savedShield : item));
        }
        catch (requestError) {
            setError(errorMessage(requestError));
            throw requestError;
        }
    };
    const deleteShield = async (shield) => {
        setError("");
        try {
            await api.deleteShield(shield);
            setShields((current) => (current || []).filter((item) => item.ShieldID !== shield.ShieldID));
        }
        catch (requestError) {
            setError(errorMessage(requestError));
        }
    };
    return a$1($, { children: [a$1("button", { type: "button", class: "add-button primary", onClick: createShield, children: [a$1("span", { class: "icon", children: "\u2795" }), "New shield"] }), error !== "" && a$1("p", { children: error }), shields === null && error === "" && a$1("p", { children: "Loading shields\u2026" }), shields !== null && shields.map((shield) => a$1(ShieldForm, { shield: shield, env: env, onSave: saveShield, onDelete: deleteShield }, shield.ShieldID)), shields !== null && shields.length === 0 && a$1("h4", { class: "no-shields", children: "No shields yet. Click the button to get started." })] });
}
function ShieldForm({ shield, env, onSave, onDelete }) {
    const [draft, setDraft] = s(shield);
    const draftRef = _(draft);
    const saveTimeout = _(null);
    const saveInFlight = _(false);
    const pendingSave = _(null);
    const [imageTick, setImageTick] = s(Date.now());
    const [secretCopied, setSecretCopied] = s(false);
    const [secretVisible, setSecretVisible] = s(false);
    y(() => () => {
        if (saveTimeout.current !== null) {
            clearTimeout(saveTimeout.current);
        }
        pendingSave.current = null;
    }, []);
    const flushSave = () => {
        if (saveInFlight.current || pendingSave.current === null) {
            saveTimeout.current = null;
            return;
        }
        const next = pendingSave.current;
        pendingSave.current = null;
        saveTimeout.current = null;
        saveInFlight.current = true;
        void onSave(next)
            .then(() => setImageTick(Date.now()))
            .catch(() => undefined)
            .finally(() => {
            saveInFlight.current = false;
            if (pendingSave.current !== null && saveTimeout.current === null) {
                flushSave();
            }
        });
    };
    const queueSave = (next) => {
        if (saveTimeout.current !== null) {
            clearTimeout(saveTimeout.current);
            saveTimeout.current = null;
        }
        if (next.ShieldKey !== undefined && next.ShieldKey !== "" && !shieldKeyPattern.test(next.ShieldKey)) {
            pendingSave.current = null;
            return;
        }
        pendingSave.current = next;
        saveTimeout.current = setTimeout(flushSave, 500);
    };
    const handleInput = (event) => {
        const input = event.target;
        let next;
        switch (input.name) {
            case "Name":
            case "ShieldKey":
            case "Title":
            case "Text":
                next = { ...draftRef.current, [input.name]: input.value };
                break;
            case "Color":
                next = { ...draftRef.current, Color: input.value.replace(/^#/, "") };
                break;
            default:
                return;
        }
        draftRef.current = next;
        setDraft(next);
        queueSave(next);
    };
    const deleteShield = async () => {
        if (!confirm("Are you sure you want to delete this shield?")) {
            return;
        }
        if (saveTimeout.current !== null) {
            clearTimeout(saveTimeout.current);
        }
        await onDelete(draftRef.current);
    };
    const markdown = `![${draft.Name}](https://${env.ImgHost}/s/${draft.PublicID})`;
    const shieldKeyInvalid = draft.ShieldKey !== undefined && draft.ShieldKey !== "" && !shieldKeyPattern.test(draft.ShieldKey);
    const shieldKeyErrorID = `shield-${draft.ShieldID}-key-error`;
    const secretInputID = `shield-${draft.ShieldID}-secret`;
    return a$1("form", { class: "shield--controller", onInput: handleInput, children: [a$1("section", { class: "name-input", children: [a$1(Input, { label: "Shield Name", name: "Name", value: draft.Name }), a$1(Input, { label: "Shield key", name: "ShieldKey", value: draft.ShieldKey || "", pattern: "[a-z0-9\\\\-]{3,64}", title: "Optional: 3-64 lowercase letters, digits, or hyphens", placeholder: "e.g. production-status", autoComplete: "off", spellcheck: false, "aria-invalid": shieldKeyInvalid, "aria-describedby": shieldKeyInvalid ? shieldKeyErrorID : undefined }), shieldKeyInvalid && a$1("p", { id: shieldKeyErrorID, class: "input-error", role: "alert", children: "Shield key must be 3-64 lowercase letters, digits, or hyphens." })] }), a$1("section", { class: "shield-container", children: a$1("img", { src: `https://${env.ImgHost}/s/${draft.PublicID}?break=${imageTick}`, alt: `${draft.Title}: ${draft.Text}` }) }), a$1("section", { class: "main-inputs", children: [a$1(Input, { label: "Title", name: "Title", value: draft.Title }), a$1(Input, { label: "Text", name: "Text", value: draft.Text }), a$1(Input, { label: "Color", name: "Color", value: `#${draft.Color.replace(/^#/, "")}`, type: "color", title: "Must be a hex color code" })] }), a$1("details", { class: "api-example", children: [a$1("summary", { children: "API Call Examples" }), a$1(ApiExamples, { env: env, title: draft.Title, text: draft.Text, color: draft.Color, token: draft.Secret })] }), a$1("section", { class: "button-container", children: a$1("button", { type: "button", class: "danger", onClick: deleteShield, children: [a$1("span", { class: "icon", children: "\u274C" }), "Delete"] }) }), a$1("section", { class: "fancy-inputs", children: [a$1(CopyableInput, { label: "Markdown", value: markdown }), a$1("label", { for: secretInputID, children: "This shield's API token" }), a$1("div", { class: "secret-input--controller", children: [a$1("input", { id: secretInputID, ...(secretVisible ? { type: "text" } : { type: "password" }), value: draft.Secret, readOnly: true, onClick: (event) => event.currentTarget.select() }), a$1("button", { type: "button", onClick: () => copy(draft.Secret, setSecretCopied), children: secretCopied ? "Copied!" : "Copy" }), a$1("button", { type: "button", onClick: () => setSecretVisible(!secretVisible), children: secretVisible ? "Hide" : "Reveal" })] })] })] });
}
function APITokens() {
    const api = _(new UserAPITokensApi()).current;
    const [tokens, setTokens] = s(null);
    const [description, setDescription] = s("");
    const [createdToken, setCreatedToken] = s("");
    const [copied, setCopied] = s(false);
    const [error, setError] = s("");
    const [creating, setCreating] = s(false);
    y(() => {
        void api.getTokens()
            .then(setTokens)
            .catch((requestError) => setError(errorMessage(requestError)));
    }, [api]);
    const createToken = async (event) => {
        event.preventDefault();
        const trimmedDescription = description.trim();
        if (trimmedDescription === "") {
            setError("Description is required.");
            return;
        }
        setCreating(true);
        setError("");
        try {
            const token = await api.createToken(trimmedDescription);
            setTokens((current) => [token, ...(current || [])]);
            setCreatedToken(token.Token);
            setDescription("");
            setCopied(false);
        }
        catch (requestError) {
            setError(errorMessage(requestError));
        }
        finally {
            setCreating(false);
        }
    };
    const revokeToken = async (token) => {
        if (!confirm(`Revoke the token “${token.Description}”? This cannot be undone.`)) {
            return;
        }
        setError("");
        try {
            await api.deleteToken(token);
            setTokens((current) => (current || []).filter((item) => item.APITokenID !== token.APITokenID));
        }
        catch (requestError) {
            setError(errorMessage(requestError));
        }
    };
    return a$1("section", { class: "api-tokens--controller", children: [a$1("h3", { children: "User API tokens" }), a$1("p", { children: "Create a token to update or create any of your shields through the API." }), a$1("form", { onSubmit: createToken, children: [a$1("label", { for: "api-token-description", children: "Description" }), a$1("input", { id: "api-token-description", name: "description", value: description, onInput: (event) => setDescription(event.currentTarget.value), required: true, maxLength: 255, placeholder: "e.g. production deploy job" }), a$1("button", { type: "submit", class: "primary", disabled: creating, children: "Create token" })] }), error !== "" && a$1("p", { children: error }), createdToken !== "" && a$1("div", { class: "created-api-token", children: [a$1("p", { children: "Copy this token now. It will not be shown again." }), a$1("label", { for: "created-api-token", children: "New API token" }), a$1("input", { id: "created-api-token", value: createdToken, readOnly: true, onClick: (event) => event.currentTarget.select() }), a$1("button", { type: "button", onClick: () => copy(createdToken, setCopied), children: copied ? "Copied!" : "Copy" })] }), a$1("div", { children: [a$1("h4", { children: "Active tokens" }), tokens === null && error === "" && a$1("p", { children: "Loading API tokens\u2026" }), tokens !== null && tokens.length === 0 && a$1("p", { children: "No API tokens yet." }), tokens !== null && tokens.length > 0 && a$1("table", { children: [a$1("thead", { children: a$1("tr", { children: [a$1("th", { children: "Description" }), a$1("th", { children: "Created" }), a$1("th", { children: "Last used" }), a$1("th", {})] }) }), a$1("tbody", { children: tokens.map((token) => a$1("tr", { children: [a$1("td", { children: token.Description }), a$1("td", { children: formatTimestamp(token.Created) }), a$1("td", { children: token.LastUsed === null ? "Never" : formatTimestamp(token.LastUsed) }), a$1("td", { children: a$1("button", { type: "button", class: "danger", onClick: () => revokeToken(token), children: "Revoke" }) })] }, token.APITokenID)) })] })] })] });
}
function currentPage() {
    return window.location.hash === "#/user" ? "user" : "dashboard";
}
function errorMessage(error) {
    return isRequestError(error) ? error.ctx.responseText : "Unable to complete that request.";
}
function formatTimestamp(value) {
    return new Date(value).toLocaleString();
}
async function copy(value, setCopied) {
    try {
        await navigator.clipboard.writeText(value);
        setCopied(true);
    }
    catch (error) {
        console.error(error);
    }
}

const defaultOptions = {
    title: "Build",
    text: "passing",
    color: "#00aa55",
};
function StaticBadgeGenerator({ env }) {
    const [options, setOptions] = s(defaultOptions);
    const [previewOptions, setPreviewOptions] = s(defaultOptions);
    y(() => {
        const updateTimeout = window.setTimeout(() => setPreviewOptions(options), 400);
        return () => window.clearTimeout(updateTimeout);
    }, [options]);
    const badgeURL = staticBadgeURL(env, options);
    const previewURL = staticBadgeURL(env, previewOptions);
    const markdown = `![${markdownAlt(options.title)}](${badgeURL})`;
    return a$1("div", { class: "static-badge-generator--controller", children: [a$1("form", { onSubmit: (event) => event.preventDefault(), children: a$1("section", { class: "main-inputs", children: [a$1(Input, { label: "Title", name: "title", value: options.title, onInput: (event) => setOptions((current) => ({ ...current, title: event.currentTarget.value })) }), a$1(Input, { label: "Text", name: "text", value: options.text, onInput: (event) => setOptions((current) => ({ ...current, text: event.currentTarget.value })) }), a$1(Input, { label: "Color", name: "color", type: "color", value: options.color, title: "Must be a hex color code", onInput: (event) => setOptions((current) => ({ ...current, color: event.currentTarget.value })) })] }) }), a$1("section", { class: "shield-container", children: a$1("img", { src: previewURL, alt: [options.title, options.text].filter(Boolean).join(": ") || "Static badge" }) }), a$1("section", { class: "fancy-inputs", children: a$1(CopyableInput, { label: "Markdown", value: markdown }) })] });
}
function mountStaticBadgeGenerator(elm, env) {
    J(a$1(StaticBadgeGenerator, { env: env }), elm);
}
function staticBadgeURL(env, options) {
    const params = new URLSearchParams({
        title: options.title,
        text: options.text,
        color: options.color.replace(/^#/, ""),
    });
    return `https://${env.ImgHost}/s?${params}`;
}
function markdownAlt(title) {
    return (title || "Badge").replace(/[\\[\]]/g, "\\$&");
}

async function Home(apiExampleElm, staticBadgeGeneratorElm) {
    const envApi = new EnvApi();
    const env = await envApi.getEnv();
    mountApiExamples(apiExampleElm, env);
    mountStaticBadgeGenerator(staticBadgeGeneratorElm, env);
}

export { Dashboard, Home };

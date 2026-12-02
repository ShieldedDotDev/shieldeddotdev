var n,t$1,u$1,i$1,f$2,o$2,e$1,l$1,c$1,a$2,h$1=Symbol.for("pv"),p$1={},y$1=[],v$1=/^m(i|n|o|s|text|space)$/,w$1=Array.isArray,d$1=y$1.slice,_$1=Object.assign;function g$1(n){n&&n.parentNode&&n.remove();}function m$1(r,u,i,f,o){var e={type:r,props:u,key:i,ref:f,__k:null,__:null,__b:0,__e:null,__c:null,constructor:h$1,__v:o||++t$1,__i:-1,__u:0};return !o&&n.vnode&&n.vnode(e),e}function $(n){return n.children}function x(n,t){this.props=n,this.context=t,this.__g=0;}function S(n,t){if(null==t)return n.__&&S(n.__,n.__i+1);for(var r;t<n.__k.length;t++)if((r=n.__k[t])&&r.__e)return r.__e;return "function"!=typeof n.type||n.props.__P?null:S(n)}function C$1(t){var r,u=t.__v,i=u.__e,f=[],o=[],e=t.__P;e&&((r=_$1({constructor:h$1},u)).__v=u.__v+1,n.vnode&&n.vnode(r),z$1(e,r,u,t.__n,e.namespaceURI,32&u.__u?[i]:null,f,i||S(u),32&u.__u,o),r.__v=u.__v,r.__.__k[r.__i]=r,E$1(f,r,o),u.__=u.__e=null,r.__e!=i&&j(r));}function j(n){if((n=n.__)&&n.__c&&!n.props.__P)return n.__e=null,n.__k.some(function(t){return t&&(n.__e=t.__e)}),j(n)}function L(t){(8&t.__g||(t.__g|=8,u$1.push(t),f$2++))&&i$1==n.debounceRendering||((i$1=n.debounceRendering)||queueMicrotask)(H);}function H(){try{for(var n,t=1;u$1.length;)u$1.length>t&&u$1.sort(o$2),n=u$1.shift(),t=u$1.length,8&n.__g&&C$1(n);}finally{(f$2=u$1.length)&&(i$1||queueMicrotask)(H);}}function I(n,t,r,u,i,f,o,e,l,c,a){var s,h,v,w,d,_,g=u.__k||y$1,k=t.length;for(l=q(r,t,g,l,k),s=0;s<k;s++)null!=(v=r.__k[s])&&(h=~v.__i&&g[v.__i]||p$1,v.__i=s,_=z$1(n,v,h,i,f,o,e,l,c,a),w=v.__e,(h.ref!=v.ref||8&h.__u)&&(h.ref&&G$1(h.ref,null,v,h),v.ref&&a.push(v.ref,v.__c||w,v)),d=d||w,4&v.__u?(l=A$1(v,l,n,!h.__v),h.__e&&(h.__e=null)):"function"==typeof v.type&&void 0!==_?l=_:w&&(l=w.nextSibling),v.__u&=-21);return r.__e=d,l}function q(n,t,r,u,i){var f,o,e,l,c,a,s,p,y,v=r.length,d=v,_=0,g=0,k=n.__k=Array(i);for(f=0;f<i;f++)null!=(o=t[f])&&"boolean"!=typeof o&&"function"!=typeof o?("object"!=typeof o||o.constructor===String?o=k[f]=m$1(null,o):w$1(o)?o=k[f]=m$1($,{children:o}):o.constructor===h$1&&o.__b?o=k[f]=m$1(o.type,o.props,o.key,o.ref,o.__v):k[f]=o,l=f+_,o.__=n,o.__b=n.__b+1,e=null,~(c=o.__i=P$1(o,r,l,d))&&(d--,(e=r[c])&&(e.__u|=2)),e&&e.__v?(o.__u|=16,c==l-1?_--:c==l+1?_++:c!=l&&(c>l?_--:_++,g=1)):(~c||(i>v?_--:i<v&&_++),"function"!=typeof o.type&&(o.__u|=4))):k[f]=null;if(g){for(a=[],s=[],f=0;f<i;f++)if((o=k[f])&&16&o.__u){for(_=0,p=a.length;_<p;)a[y=_+p>>1]<o.__i?_=y+1:p=y;a[_]=o.__i,s[f]=_+1;}for(_=a.length;f--;)s[f]&&(s[f]==_?_--:k[f].__u|=4);}if(d)for(f=0;f<v;f++)!(e=r[f])||2&e.__u||(e.__e==u&&(u=S(e)),J(e,e));return u}function A$1(n,t,r,u){var i,f,o,e;if("function"==typeof n.type){if(n.props.__P)return t;if(i=n.__k)for(f=0;f<i.length;f++)i[f]&&(i[f].__=n,t=A$1(i[f],t,r,false));return t}for(t&&!t.parentNode&&(t=S(n))&&!t.parentNode&&(t=null),o=n.__e,e=t;e&&8==e.nodeType;)e=e.nextSibling;for(o!=e&&(!u&&r.moveBefore&&o.parentNode?r.moveBefore(o,t):r.insertBefore(o,t||null)),t=o;(t=t&&t.nextSibling)&&8==t.nodeType&&!t.data.startsWith("$s"););return t}function P$1(n,t,r,u){var i,f=n.key,o=n.type,e=t[r],l=e&&!(2&e.__u);if(null===e&&null==f||l&&f==e.key&&o==e.type)return r;if(u>(l?1:0)){for(i=r-1;i>=0;i--)if((e=t[i])&&!(2&e.__u)&&f==e.key&&o==e.type)return i;for(i=r+1;i<t.length;i++)if((e=t[i])&&!(2&e.__u)&&f==e.key&&o==e.type)return i}return  -1}function T$1(n,t,r){null==r&&(r=""),"-"==t[0]?n.setProperty(t,r):n[t]=r;}function N(n,t,r,u,i){var f,o;if("style"==t)if("string"==typeof r)n.style.cssText=r;else {if("string"==typeof u&&(n.style.cssText=u=""),u)for(t in u)r&&t in r||T$1(n.style,t);if(r)for(t in r)u&&r[t]==u[t]||T$1(n.style,t,r[t]);}else if("o"==t[0]&&"n"==t[1])"function"!=typeof r&&(r=null),"function"!=typeof u&&(u=null),(n.__e||(n.__e={}))[t]=r,r&&u||(o=a$2[t]||(a$2[t]=V(t)),(n.__a||(n.__a={}))[t]=c$1,f=t!=(t=t.replace(l$1,"$1")),(t=t.slice(2))[0]<"a"&&(t=t.toLowerCase()),r?n.addEventListener(t,o,f):n.removeEventListener(t,o,f));else {if("http://www.w3.org/2000/svg"==i)t=t.replace(/xlink(H|:h)/,"h").replace(/sName$/,"s");else if("width"!=t&&"height"!=t&&"href"!=t&&"list"!=t&&"form"!=t&&"tabIndex"!=t&&"download"!=t&&"rowSpan"!=t&&"colSpan"!=t&&"role"!=t&&"popover"!=t&&t in n)try{return void(n[t]=null==r?"":r)}catch(n){}if("function"==typeof r)return;null==r||false===r&&"-"!=t[4]?n.removeAttribute(t):n.setAttribute(t,"popover"==t&&1==r?"":r);}}function V(t){return function(r){var u=this.__e;if(u){if(u=u[t],null==r[e$1])r[e$1]=c$1++;else if(r[e$1]<this.__a[t])return;return u(n.event?n.event(r):r)}}}function z$1(t,r,u,i,f,o,e,l,c,a){var s,p,v,d,k,b,m,M,C,j,L,H,q,A,O,P,T,N,V=r.type;if(r.constructor!==h$1)return null;128&u.__u&&(c=32&u.__u,s=u.__c.__z)&&(r.__u|=c,p=o=[],8==s.nodeType?l=B$1(s,o):o.push(s),l=o[0]||l),(s=n.__b)&&s(r);n:if("function"==typeof V){v=e.length;try{if(M=r.props,C=(s=V.prototype)&&s.render,j=(s=V.contextType)&&i[s.__c],L=s?j?j.props.value:s.__:i,(d=u.__c)?(r.__c=d,2&d.__g&&(d.__g|=1)):(C?r.__c=d=new V(M,L):(r.__c=d=new x(M,L),d.constructor=V,d.render=K),j&&j.sub(d),d.state||(d.state={}),d.__n=i,d.__g|=8,d.__h=[],d.__k=[]),C&&(d.__s||(d.__s=d.state),V.getDerivedStateFromProps&&(d.__s==d.state&&(d.__s=_$1({},d.__s)),_$1(d.__s,V.getDerivedStateFromProps(M,d.__s)))),k=d.props,b=d.state,d.__v=r,u.__c){if(M!==k&&C&&!V.getDerivedStateFromProps&&d.componentWillReceiveProps&&d.componentWillReceiveProps(M,L),r.__v==u.__v&&!(8&d.__g)||!(4&d.__g)&&d.shouldComponentUpdate&&!1===d.shouldComponentUpdate(M,d.__s,L)){r.__v!=u.__v&&(d.props=M,d.state=d.__s,d.__g&=-9),r.__e=u.__e,r.__k=u.__k,r.__k.some(function(n){n&&(n.__=r);}),y$1.push.apply(d.__h,d.__k),d.__k=[],d.__h.length&&e.push(d),l=S(u);break n}d.componentWillUpdate&&d.componentWillUpdate(M,d.__s,L),C&&d.componentDidUpdate&&d.__h.push(function(){d.componentDidUpdate(k,b,m);});}else C&&!V.getDerivedStateFromProps&&d.componentWillMount&&d.componentWillMount(),C&&d.componentDidMount&&d.__h.push(d.componentDidMount);d.context=L,d.props=M,d.__P=t,d.__g&=-5,H=n.__r,q=C?25:0;do{d.__g&=-9,H&&H(r),s=d.render(d.props,d.state=d.__s,d.context);}while(8&d.__g&&++q<25);C&&(y$1.push.apply(d.__h,d.__k),d.__k=[]),d.state=d.__s,d.getChildContext&&(i=_$1({},i,d.getChildContext())),C&&u.__c&&d.getSnapshotBeforeUpdate&&(m=d.getSnapshotBeforeUpdate(k,b)),A=s&&s.type===$&&null==s.key?s.props.children:s,M.__P&&(s=l,f=(t=M.__P).namespaceURI,c=o=null,u.props&&u.props.__P!=t&&(u.__k.some(function(n){n&&J(n,n);}),u.__k=null),l=u.__k?S(u,0):null),l=I(t,w$1(A)?A:[A],r,u,i,f,o,e,l,c,a),M.__P&&(r.__e=null,l=s),r.__u&=-161,p&&p.some(g$1),d.__h.length&&e.push(d),1&d.__g&&(d.__g&=-4);}catch(t){if(e.length=v,r.__v=null,c||o)if(t&&t.then){if(r.__u|=128|c,o){for(~(T=o.indexOf(l||void 0))||(T=o.length);(N=o[T-1])&&8==N.nodeType;)T--;for(;T<o.length;T++)if(N=o[T])if(o[T]=null,O){if(N==P)break}else {if(8!=N.nodeType)break;N.data.startsWith("$s")&&(P=B$1(O=N));}}if(!O){for(;l&&8==l.nodeType&&l.nextSibling;)l=l.nextSibling;O=l;}(s=B$1(O=r.__c.__z||(r.__c.__z=O)))?(r.__e=O,l=s):r.__e=l,l=l&&l.nextSibling;}else o&&o.some(g$1);else r.__e=u.__e;r.__k||(r.__k=u.__k||[]),t&&t.then||D$1(r),n.__e(t,r,u);}}else l=r.__e=F(u.__e,r,u,i,f,o,e,c,a,t);return (s=n.diffed)&&s(r),l}function B$1(n,t){if(n&&8==n.nodeType&&n.data.startsWith("$s"))for(var r=1;n=n.nextSibling;){if(8==n.nodeType)if(n.data.startsWith("$s"))r++;else if(n.data.startsWith("/$s")&&!--r)return n;t&&t.push(n);}}function D$1(n){n&&(n.__c&&(n.__c.__g|=4),n.__k&&n.__k.some(D$1));}function E$1(t,r,u){for(var i=0;i<u.length;)G$1(u[i++],u[i++],u[i++]);n.__c&&n.__c(r,t),t.some(function(r){try{t=r.__h,r.__h=[],t.some(function(n){n.call(r);});}catch(t){n.__e(t,r.__v);}});}function F(t,r,u,i,f,o,e,l,c,a){var s,h,y,_,k,b,m,M,$=u.props||p$1,x=r.props,C=r.type;if("svg"==C?f="http://www.w3.org/2000/svg":"math"==C?f="http://www.w3.org/1998/Math/MathML":f||(f="http://www.w3.org/1999/xhtml"),o)for(s=0;s<o.length;s++)if((k=o[s])&&(C?k.localName==C:3==k.nodeType)){t=k,o[s]=null;break}if(!t){if(M=a.ownerDocument||document,!C)return M.createTextNode(x);t=M.createElementNS(f,C,x.is?x:a),l&&(n.__m&&n.__m(r,o),l=false),o=null;}if(C){if(a="template"==C&&t.content||t,o="textarea"==C&&null!=x.defaultValue?null:o&&d$1.call(a.childNodes),!l&&o)for($={},s=0;s<t.attributes.length;s++)$[(k=t.attributes[s]).name]=k.value;for(s in $)k=$[s],"dangerouslySetInnerHTML"==s?y=k:"children"==s||s in x||"value"==s&&"defaultValue"in x||"checked"==s&&"defaultChecked"in x||N(t,s,null,k,f);for(s in x)k=x[s],"children"==s?_=k:"dangerouslySetInnerHTML"==s?h=k:"value"==s?b=k:"checked"==s?m=k:l&&"function"!=typeof k||$[s]===k||N(t,s,k,$[s],f);h?(l||y&&(h.__html==y.__html||h.__html==t.innerHTML)||(t.innerHTML=h.__html),r.__k=[]):(y&&(t.textContent=""),("foreignObject"==C||"http://www.w3.org/1998/Math/MathML"==f&&v$1.test(C))&&(f="http://www.w3.org/1999/xhtml"),I(a,w$1(_)?_:[_],r,u,i,f,o,e,o?o[0]:u.__k&&S(u,0),l,c),o&&o.some(g$1)),l&&"textarea"!=C||(s="value","progress"==C&&null==b?t.removeAttribute(s):null==b||b===t[s]&&("progress"!=C||b)||N(t,s,b,$[s],f),s="checked",null!=m&&m!=t[s]&&N(t,s,m,$[s],f));}else $===x||l&&t.data==x||(t.data=x);return t}function G$1(t,r,u,i){try{"function"==typeof t?r?r.__x=t(r)||1:i&&(i=i.__c||i.__e)&&(r=i.__x)&&(i.__x=null,"function"==typeof r?r():t(null)):t.current=r;}catch(t){n.__e(t,u);}}function J(t,r,u){var i,f,o,e;if(n.unmount&&n.unmount(t),!(i=t.ref)||i.current&&i.current!=t.__e||G$1(i,null,r,t),i=t.__c){if(i.componentWillUnmount)try{i.componentWillUnmount();}catch(t){n.__e(t,r);}i.__P=i.__n=null;}if(i=t.__k)for(e=0;e<i.length;e++)i[e]&&J(i[e],r,"function"!=typeof t.type||u&&!t.props.__P);!u&&(i=t.__c)&&(i=i.__z)&&(f=B$1(i,o=[]))&&(i==t.__e&&o.some(g$1),g$1(f),g$1(i)),u||g$1(t.__e),t.__e=t.__c=t.__=null;}function K(n,t,r){return this.constructor(n,r)}function Q(t,r){var u,i,f,o;n.__&&n.__(t,r),9==r.nodeType&&(r=r.documentElement),i=(u=t&&32&t.__u)?null:r.__k,r.__k=m$1($,{children:[t]}),f=[],o=[],z$1(r,r.__k,i||p$1,p$1,r.namespaceURI,i?null:r.firstChild?d$1.call(r.childNodes):null,f,i?i.__e:r.firstChild,u,o),E$1(f,r.__k,o),r.__k.props.children=null;}n={__e:function(n,t,r,u){for(var i,o,e;t=t.__;)if((i=t.__c)&&!(1&i.__g)){i.__g|=4;try{if((e=(o=i.constructor)&&o.getDerivedStateFromError)&&i.setState(o.getDerivedStateFromError(n)),i.componentDidCatch&&(i.componentDidCatch(n,u||{}),e=1),e&&8&i.__g)return void(i.__g|=2)}catch(t){n=t;}}throw f$2=0,n}},t$1=0,x.prototype.setState=function(n,t){var r=this.__s;r&&r!=this.state||(r=this.__s=_$1({},this.state)),"function"==typeof n&&(n=n(_$1({},r),this.props)),n&&(_$1(r,n),this.__v&&(t&&this.__k.push(t),L(this)));},x.prototype.forceUpdate=function(n){this.__v&&(this.__g|=4,n&&this.__h.push(n),L(this));},x.prototype.render=$,u$1=[],f$2=0,o$2=function(n,t){return n.__v.__b-t.__v.__b},e$1=Symbol(),l$1=/(PointerCapture)$|Capture$/i,c$1=0,a$2={};

var f$1=Symbol.for("pv"),o$1=0;function a$1(t,e,n$1,u,a,i){e||(e={});var c,l,p=e;if("ref"in p&&"function"!=typeof t)for(l in p={},e)"ref"==l?c=e[l]:p[l]=e[l];var s={type:t,props:p,key:n$1,ref:c,__k:null,__:null,__b:0,__e:null,__c:null,constructor:f$1,__v:--o$1,__i:-1,__u:0};return n.vnode&&n.vnode(s),s}

var t,r,u,i,o=Object.is,f=0,c=[],e=[],a=n,v=a.__b,l=a.__r,m=a.diffed,h=a.__c,s=a.unmount,p=a.__;function y(n,t){a.__h&&a.__h(r,n,f||t),f=0;var u=r.__H||(r.__H={__:[],__h:[]});return n>=u.__.length&&u.__.push({}),u.__[n]}function d(n){return f=1,_(G,n)}function _(n,u,i){var f=y(t++,2);if(f.t=n,!f.__c&&(f.__=[G(void 0,u),function(n){var t=(f.__N||f.__)[0],r=f.t(t,n);o(t,r)||(f.__N=[r,f.__[1]],f.__c.setState({}));}],f.__c=r,!r.__f)){r.__f=true;var c=r.shouldComponentUpdate;r.shouldComponentUpdate=function(n,t,r){var u=this.__H;if(!u)return  true;var i=false,f=this.props!=n;if(u.__.some(function(n){n.__N&&(i=true,o(n.__[0],n.__N[0])||(f=true));}),c){var e=c.call(this,n,t,r);return i?e||f:e}return !i||f};}return f.__}function A(n,u){var i=y(t++,3);!a.__s&&E(i.__H,u)&&(i.__P=true,i.__=n,i.u=u,r.__H.__h.push(i));}function T(n){return f=5,w(function(){return {current:n}},[])}function w(n,r){var u=y(t++,7);return E(u.__H,r)&&(u.__=n(),u.__H=r),u.__}function P(){var n=y(t++,11);if(!n.__){for(var u=r.__v;!u.__m&&u.__;)u=u.__;var i=u.__m||(u.__m=[0,0]);n.__="P"+i[0]+"-"+i[1]++;}return n.__}function g(){var n;do{for(;n=e.shift();)try{C(n);}catch(t){a.__e(t,{__:(n=n.__P)&&n.__v});}for(;n=c.shift();){var t=n.__H;if(n.__P&&t)try{t.__h.some(C),t.__h.some(D),t.__h=[];}catch(r){t.__h=[],a.__e(r,n.__v);}}}while(e.length)}a.__b=function(n){r=null,v&&v(n);},a.__=function(n,t){n&&t.__k&&t.__k.__m&&(n.__m=t.__k.__m),p&&p(n,t);},a.__r=function(n){l&&l(n),t=0;var i=(r=n.__c).__H;i&&(u==r?r.__h=[]:(i.__h.some(C),i.__h.some(D),t=0),i.__h=[],i.__.some(function(n){n.__N&&(n.__=n.__N),n.u=n.__N=void 0;})),u=r;},a.diffed=function(n){m&&m(n);var t=n.__c;t&&t.__H&&(t.__H.__h.length&&B(c.push(t)),t.__H.__.some(function(n){n.u&&(n.__H=n.u);})),u=r=null;},a.__c=function(n,t){t.some(function(n){try{n.__h.some(C),n.__h=n.__h.filter(function(n){return !n.__||D(n)});}catch(t){n.__h=[function(){throw t}];}}),h&&h(n,t);},a.unmount=function(n){s&&s(n);var t,r,u=n.__c;u&&u.__H&&(u.__H.__.some(function(u){try{if(u.__P&&u.__c){if(void 0===r){for(r=n.__;r&&(!r.__c||!r.__c.__P);)r=r.__;r=r&&r.__c;}u.__P=r,B(e.push(u));}else C(u);}catch(n){t=n;}}),u.__H=void 0,t&&a.__e(t,u.__v));};var k="function"==typeof requestAnimationFrame;function z(n){var t,r=function(){clearTimeout(u),k&&cancelAnimationFrame(t),setTimeout(n);},u=setTimeout(r,35);k&&(t=requestAnimationFrame(r));}function B(n){1!=n&&i==a.requestAnimationFrame||((i=a.requestAnimationFrame)||z)(g);}function C(n){var t=r,u=n.__c;"function"==typeof u&&(n.__c=void 0,u()),r=t;}function D(n){var t=r;n.__c=n.__(),r=t;}function E(n,t){return !n||n.length!=t.length||t.some(function(t,r){return !o(t,n[r])})}function G(n,t){return "function"==typeof t?t(n):t}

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
    const [selectedExample, setSelectedExample] = d(apiExamples[0]);
    const example = selectedExample[1](env, title, text, color, token);
    return a$1("div", { class: "api-example--controller", children: [a$1("ul", { "aria-label": "API example format", children: apiExamples.map((item) => a$1("li", { children: a$1("button", { type: "button", "aria-pressed": item[0] === selectedExample[0], onClick: () => setSelectedExample(item), children: item[0] }) }, item[0])) }), a$1("pre", { children: a$1("code", { children: example }) })] });
}
function mountApiExamples(elm, env) {
    Q(a$1(ApiExamples, { env: env }), elm);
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
    const generatedID = P();
    const id = suppliedID || generatedID;
    const [copied, setCopied] = d(false);
    A(() => setCopied(false), [value]);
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
    const generatedID = P();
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
    Q(a$1(DashboardApp, { env: env }), elm);
}
function DashboardApp({ env }) {
    const [page, setPage] = d(currentPage());
    A(() => {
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
    const api = T(new ShieldsApi()).current;
    const [shields, setShields] = d(null);
    const [error, setError] = d("");
    A(() => {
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
    const [draft, setDraft] = d(shield);
    const draftRef = T(draft);
    const saveTimeout = T(null);
    const saveInFlight = T(false);
    const pendingSave = T(null);
    const [imageTick, setImageTick] = d(Date.now());
    const [secretCopied, setSecretCopied] = d(false);
    const [secretVisible, setSecretVisible] = d(false);
    A(() => () => {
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
    const api = T(new UserAPITokensApi()).current;
    const [tokens, setTokens] = d(null);
    const [description, setDescription] = d("");
    const [createdToken, setCreatedToken] = d("");
    const [copied, setCopied] = d(false);
    const [error, setError] = d("");
    const [creating, setCreating] = d(false);
    A(() => {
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
    const [options, setOptions] = d(defaultOptions);
    const [previewOptions, setPreviewOptions] = d(defaultOptions);
    A(() => {
        const updateTimeout = window.setTimeout(() => setPreviewOptions(options), 400);
        return () => window.clearTimeout(updateTimeout);
    }, [options]);
    const badgeURL = staticBadgeURL(env, options);
    const previewURL = staticBadgeURL(env, previewOptions);
    const markdown = `![${markdownAlt(options.title)}](${badgeURL})`;
    return a$1("div", { class: "static-badge-generator--controller", children: [a$1("form", { onSubmit: (event) => event.preventDefault(), children: a$1("section", { class: "main-inputs", children: [a$1(Input, { label: "Title", name: "title", value: options.title, onInput: (event) => setOptions((current) => ({ ...current, title: event.currentTarget.value })) }), a$1(Input, { label: "Text", name: "text", value: options.text, onInput: (event) => setOptions((current) => ({ ...current, text: event.currentTarget.value })) }), a$1(Input, { label: "Color", name: "color", type: "color", value: options.color, title: "Must be a hex color code", onInput: (event) => setOptions((current) => ({ ...current, color: event.currentTarget.value })) })] }) }), a$1("section", { class: "shield-container", children: a$1("img", { src: previewURL, alt: [options.title, options.text].filter(Boolean).join(": ") || "Static badge" }) }), a$1("section", { class: "fancy-inputs", children: a$1(CopyableInput, { label: "Markdown", value: markdown }) })] });
}
function mountStaticBadgeGenerator(elm, env) {
    Q(a$1(StaticBadgeGenerator, { env: env }), elm);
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

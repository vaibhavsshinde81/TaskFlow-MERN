export function validate(body) {
 if (!body || typeof body !== 'object') throw Error('Invalid task');
 const {title, description='', priority='Medium', status='Todo'}=body;
 if(typeof title!=='string'||!title.trim()||title.trim().length>120) throw Error('Title must contain 1–120 characters');
 if(typeof description!=='string'||description.length>1000) throw Error('Description must be at most 1000 characters');
 if(!['Low','Medium','High'].includes(priority)||!['Todo','Doing','Done'].includes(status)) throw Error('Invalid priority or status');
 return {title:title.trim(),description,priority,status};
}

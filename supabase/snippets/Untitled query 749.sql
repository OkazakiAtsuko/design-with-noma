update public.lesson_items
set content = jsonb_set(content, '{questions,2,text}', '"この資料は、なぜ使うんですか？"')
where item_key = '1-3'
  and content #>> '{questions,2,text}' = 'この資料は、何のために使うんですか？';
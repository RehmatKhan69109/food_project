$(document).ready(function(){

    $.getJSON("/food/fatch_all_category",function(response){

        var category=response.data

        category.map((item)=>{
            $('#categoryid').append($('<option>').text(item.categoryname).val(item.categoryid))
        })
    })

    $('#categoryid').change(function(){

        $.getJSON("/food/fatch_all_subcategory",{ categoryid:$('#categoryid').val()},function(response){

            var subcategory=response.data
            $('#subcategoryid').empty()
             $('#subcategoryid').append($('<option>').text('Select SubCaterogy'))
            subcategory.map((item)=>{
                $('#subcategoryid').append($('<option>').text(item.subcategoryname).val(item.subcategoryid))
            })
        })
    })
})
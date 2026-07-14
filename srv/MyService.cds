using {fioricapm.db as db} from '../db/datamodel';

// using{ZPPE223_POA_SRV as external} from './external/ZPPE223_POA_SRV';

// service ZPPE223_POA_Service @(path:'/ZPPE223_POA_Service') {
//     entity ZPPE223_POA_Set as projection on external.QNMESSAGESet;
// }

service MyService @(path: '/MyService') {

    function hello(name: String) returns String;

     
    entity BooksSet @(odata.draft.enabled:true,
    Common.DefaultValuesFunction:'getAuthor')    as
        projection on db.Books {
            *,
            ROUND(
                price, 0
            ) as price : Int64,
            case gender
                when 'M' then 'Male'
                when 'F' then 'Female'
                else 'Other'
                end as gender : String
        }
        actions {
            @cds.odata.bindingparameter.name    : '_rishi'
            @Common.SideEffects:{TargetProperties:['_rishi/price']}
            action setPrice();
        };
                function getAuthor() returns String;


    entity ChaptersSet as projection on db.Chapters;
    entity GenderSet   as projection on db.genderVH;
    entity AgeGroupSet as projection on db.ageGroupVH;
    // @odata.draft.enabled
    entity EmployeeSet as projection on db.Employee;
}

annotate MyService.EmployeeSet with @Capabilities: {

    InsertRestrictions: {Insertable: false},
    UpdateRestrictions: {Updatable: false}

};

annotate MyService.BooksSet with @(

UI: {
    SelectionFields               : [
        ageGroup,
        author,
        title,
        price,
        country_code
    ],
    LineItem                      : [
        {
            Label: 'Age Group',
            Value: ageGroup
        },
        {
            Label: 'Author',
            Value: author
        },
        {
            Label: 'Title',
            Value: title
        },
        {
            Label: 'Price',
            Value: price
        },
        {
            $Type: 'UI.DataFieldForAction',
            Label: 'Set Price',
            Inline: true,
            Action: 'MyService.setPrice'
        },
        {
            Label: 'Gender',
            Value: gender
        },
        {
            Label: 'Published Date',
            Value: publishedDate
        },
        {
            Label: 'Country',
            Value: country_code
        }
    ],
    HeaderInfo                    : {
        $Type         : 'UI.HeaderInfoType',
        TypeName      : 'Book',
        TypeNamePlural: 'Books',
        Title         : {Value: title},
        Description   : {Value: author}
    },
    Facets                        : [
        {
            $Type : 'UI.ReferenceFacet',
            Label : 'General Information',
            Target: '@UI.FieldGroup#GeneralInformation'
        },
        {
            $Type : 'UI.ReferenceFacet',
            Label : 'Publication Details',
            Target: '@UI.FieldGroup#PublicationDetails'
        },
        {
            $Type : 'UI.ReferenceFacet',
            Label : 'Pricing Information',
            Target: '@UI.FieldGroup#PricingInformation'
        }
    ],
    FieldGroup #GeneralInformation: {Data: [
        {Value: title},
        {Value: author},
        {Value: ageGroup}
    ]

    },
    FieldGroup #PublicationDetails: {Data: [
        {Value: publishedDate},
        {Value: country_code}
    ]

    },
    FieldGroup #PricingInformation: {Data: [
        {Value: price},
        {Value: gender}
    ]

    },
}

);

annotate MyService.BooksSet with {
    gender   @(

    Common.ValueList: {
        CollectionPath: 'GenderSet',
        Parameters    : [
            {
                $Type            : 'Common.ValueListParameterInOut',
                LocalDataProperty: 'gender',
                ValueListProperty: 'code'
            },
            {
                $Type            : 'Common.ValueListParameterDisplayOnly',
                ValueListProperty: 'text'
            }
        ]
    });

    ageGroup @(

    Common.ValueList: {
        CollectionPath: 'AgeGroupSet',
        Parameters    : [
            {
                $Type            : 'Common.ValueListParameterInOut',
                LocalDataProperty: 'ageGroup',
                ValueListProperty: 'code'
            },
            {
                $Type            : 'Common.ValueListParameterDisplayOnly',
                ValueListProperty: 'text'
            }
        ]
    });


    country  @(Common.ValueList: {
        CollectionPath: 'Countries',
        Parameters    : [
            {
                $Type            : 'Common.ValueListParameterInOut',
                LocalDataProperty: country_code,
                ValueListProperty: 'code'
            },
            {
                $Type            : 'Common.ValueListParameterDisplayOnly',
                ValueListProperty: 'name'
            }
        ]
    });


}

annotate MyService.EmployeeSet with @(

UI: {
    SelectionFields                : [
        firstName,
        lastName,
        email,
        phoneNumber,
        salary,
        country_code
    ],
    LineItem                       : [
        {
            Label: 'First Name',
            Value: firstName
        },
        {
            Label: 'Last Name',
            Value: lastName
        },
        {
            Label: 'Email',
            Value: email
        },
        {
            Label: 'Phone Number',
            Value: phoneNumber
        },
        {
            Label: 'Salary',
            Value: salary
        }
    ],
    HeaderInfo                     : {
        $Type         : 'UI.HeaderInfoType',
        TypeName      : 'Employee',
        TypeNamePlural: 'Employees',
        Title         : {Value: firstName},
        Description   : {Value: lastName}
    },
    Facets                         : [
        {
            $Type : 'UI.ReferenceFacet',
            Label : 'Employee Information',
            Target: '@UI.FieldGroup#EmployeeInformation'
        },
        {
            $Type : 'UI.ReferenceFacet',
            Label : 'Contact Details',
            Target: '@UI.FieldGroup#ContactDetails'
        },
        {
            $Type : 'UI.ReferenceFacet',
            Label : 'Salary Information',
            Target: '@UI.FieldGroup#SalaryInformation'
        }
    ],

    FieldGroup #EmployeeInformation: {Data: [
        {Value: firstName},
        {Value: lastName},
        {Value: country_code}
    ]},
    FieldGroup #ContactDetails     : {Data: [
        {Value: email},
        {Value: phone}
    ]},
    FieldGroup #SalaryInformation  : {Data: [{Value: salary}]}

});

annotate MyService.EmployeeSet with {

    country @(Common.ValueList: {
        CollectionPath: 'Countries',
        Parameters    : [
            {
                $Type            : 'Common.ValueListParameterInOut',
                LocalDataProperty: country_code,
                ValueListProperty: 'code'
            },
            {
                $Type            : 'Common.ValueListParameterDisplayOnly',
                ValueListProperty: 'name'
            }
        ]
    });
}

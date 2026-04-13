import React, { useMemo } from "react";
import { Button, Card, Container, Form } from "react-bootstrap";
import Smloader from "../../../../common/smloader/smloader";
import Pageheader from "../../../../pageheader/pageheader";

const HolidaysAddScreen = ({
  handleSubmit,
  handleChange,
  setFieldValue,
  editingHoliday,
  Updateloader,
  touched,
  loading,
  values,
  errors,
  // formik,
}) => {
  const isUnchanged = useMemo(() => {
    if (!editingHoliday) return false; 
    const { name, type, dates, status, description } = values;

    if (
      name !== editingHoliday.name ||
      type !== editingHoliday.type ||
      status !== editingHoliday.status ||
      description !== editingHoliday.description
    )
      return false;

    const originalDates = editingHoliday.dates.map(d => d.split("T")[0]);
    if (dates.length !== originalDates.length) return false;
    for (let i = 0; i < dates.length; i++) {
      if (dates[i] !== originalDates[i]) return false;
    }

    return true; 
  }, [values, editingHoliday]);
  return (
    <>
      <Pageheader
        title={
          editingHoliday ? "Holidays Update Screen" : "Holidays Add Screen"
        }
        heading="Holidays"
        active="Holidays "
      />
      <div className="container-flui px-">
        <div className="row justify-content-center">
          <div className="mx-aut col-12 col-lg-12">
            <Card className="shadow-sm">
              <Card.Body className="p-4">
                <h1 className="mb-4 text-dark">
                  {editingHoliday ? "Update Holiday" : "Add New Holiday"}
                </h1>

                <Form onSubmit={handleSubmit}>
                  <div className="row">
                    <Form.Group className="mb-3 col-md-6 ">
                      <Form.Label className="text-muted">
                        Holiday Name
                      </Form.Label>
                      <Form.Control
                        type="text"
                        name="name"
                        value={values.name}
                        onChange={handleChange}
                        isInvalid={touched.name && errors.name}
                      />
                      <Form.Control.Feedback type="invalid">
                        {errors.name}
                      </Form.Control.Feedback>
                    </Form.Group>

                    <Form.Group className="mb-3 text-muted col-md-6">
                      <Form.Label className="text-muted">
                        Holiday Type
                      </Form.Label>
                      <Form.Select
                        className="text-muted"
                        name="type"
                        value={values.type}
                        onChange={handleChange}
                      >
                        <option  value="national">
                          National Holiday
                        </option>
                        <option value="company">Company Holiday</option>
                        <option value="religious">Regional Holiday</option>
                        <option value="other">Other</option>
                      </Form.Select>
                    </Form.Group>
                  </div>

                  <Form.Group className="mb-3">
                    <Form.Label className="text-muted me-3">Dates</Form.Label>
                    <div className="row">
                      {values.dates.map((date, index) => (
                        <div key={index} className="col-md-6 mb-2">
                          <div className="d-flex gap-2">
                            <Form.Control
                              type="date"
                              name={`dates[${index}]`}
                              value={values.dates[index]}
                              onChange={handleChange}
                              isInvalid={
                                touched.dates?.[index] && errors.dates?.[index]
                              }
                            />
                            <Button
                              variant="danger"
                              type="button"
                              onClick={() => {
                                const newDates = [...values.dates];
                                newDates.splice(index, 1);
                                setFieldValue("dates", newDates);
                              }}
                              disabled={values.dates.length === 1}
                            >
                              Remove
                            </Button>
                          </div>
                          <Form.Control.Feedback type="invalid">
                            {errors.dates?.[index]}
                          </Form.Control.Feedback>
                        </div>
                      ))}

                      <div className="col-12">
                        <Button
                          variant="secondary"
                          type="button"
                          onClick={() =>
                            setFieldValue("dates", [...values.dates, ""])
                          }
                        >
                          + Add Another Date
                        </Button>
                      </div>
                    </div>
                  </Form.Group>

                  <Form.Group className="mb-4">
                    <Form.Label className="text-muted">Status</Form.Label>
                    <Form.Select
                      className="text-muted"
                      name="status"
                      value={values.status}
                      onChange={handleChange}
                      isInvalid={touched.status && errors.status}
                    >
                      <option value="active">Active</option>
                      <option value="inactive">Inactive</option>
                    </Form.Select>
                    <Form.Control.Feedback type="invalid">
                      {errors.status}
                    </Form.Control.Feedback>
                  </Form.Group>

                  <Form.Group className="mb-3">
                    <Form.Label className="text-muted">Description</Form.Label>
                    <Form.Control
                      className="text-muted"
                      as="textarea"
                      name="description"
                      value={values.description}
                      onChange={handleChange}
                      isInvalid={touched.description && errors.description}
                    />
                    <Form.Control.Feedback type="invalid">
                      {errors.description}
                    </Form.Control.Feedback>
                  </Form.Group>

                  <div className="d-flex gap-2 " style={{ width: "200px" }}>
                    <Button
                      variant="primary"
                      type="submit"
                      className="flex-grow-1"
                       disabled={(editingHoliday && isUnchanged) || loading || Updateloader}
                    >
                    {loading || Updateloader ? (
                        <Smloader size={"text-white spinner-border-sm "} />
                      ) : editingHoliday ? (
                        "Save Update Holiday"
                      ) : (
                        "Save Add Holiday"
                      )}
                    </Button>
                  </div>
                </Form>
              </Card.Body>
            </Card>
          </div>
        </div>
      </div>
    </>
  );
};

export default HolidaysAddScreen;
